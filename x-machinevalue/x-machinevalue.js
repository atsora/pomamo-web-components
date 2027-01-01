// Copyright (C) 2026 Atsora Solutions
//
// SPDX-License-Identifier: Apache-2.0

/**
 * Definition of tag x-machinevalue used to display a single live value of a machine
 * (or of a group of machines) as a compact text that fits its box, whatever its size.
 *
 * @module x-machinevalue
 * @requires module:pulseComponent
 * @requires module:pulseUtility
 * @requires module:pulseConfig
 */
import * as pulseComponent from 'pulsecomponent';
import * as pulseUtility from 'pulseUtility';
import * as pulseConfig from 'pulseConfig';

(function () {

  /** Color thresholds (in %) of each rate by default: same as x-oeegauge */
  const OEE_THRESHOLDS = {
    oee: { target: 85, red: 60 },
    ooe: { target: 75, red: 50 },
    teep: { target: 60, red: 40 }
  };

  const NAME_REFRESH_SECONDS = 3600;

  /** Maximum number of tools that are listed, the other ones are counted ("+2") */
  const MAX_TOOLS = 3;

  /**
   * A line is an array of fragments
   * @typedef {{ text: string, className?: string, background?: string, color?: string }} Fragment
   */

  /**
   * Trunk a number of parts with 2 decimals if needed
   * @param {number} x
   * @returns {number}
   */
  function truncate (x) {
    return Math.floor(x * 100) / 100;
  }

  /**
   * CSS class from a rate and its color thresholds
   * @param {number} rate - between 0 and 1
   * @param {number} red - in %
   * @param {number} target - in %
   * @returns {string}
   */
  function getRateClass (rate, red, target) {
    if (rate < red / 100) {
      return 'machinevalue-bad';
    }
    return (rate < target / 100) ? 'machinevalue-medium' : 'machinevalue-good';
  }

  /**
   * Approximate width of a text, in number of latin characters
   * (the Japanese characters are about twice as wide)
   * @param {string} text
   * @returns {number}
   */
  function getTextWidth (text) {
    let width = 0;
    for (const c of text) {
      width += (c.codePointAt(0) >= 0x2E80) ? 1.7 : 1;
    }
    return width;
  }

  /**
   * Each type of value: its request, and the lines to display from the response.
   * `this` is the component. `group`: a group of machines is accepted too.
   */
  const VALUE_TYPES = {
    name: {
      group: true,
      getUrl () {
        return 'Machine/Name?' + this._getMachineOrGroupParameter();
      },
      getLines (data) {
        return [[{ text: data.Display || data.Name }]];
      }
    },
    // Same data as x-lastworkinformation (page running): the work informations
    // (part, operation...) depend on the configuration of the web service
    operation: {
      group: true,
      getUrl () {
        return 'GetLastWorkInformationV3/' + encodeURIComponent(this._getMachineOrGroup());
      },
      getLines (data) {
        if (data.SlotMissing || (data.MonitoredMachineOperationBar == 'None')) {
          return [];
        }
        return (data.WorkInformations || [])
          .filter(workInformation => workInformation.Value)
          .map(workInformation => [{ text: workInformation.Value }]);
      }
    },
    // Same data as x-production: parts done / goal now, for the current shift
    production: {
      group: true,
      getUrl () {
        return 'Operation/ProductionMachiningStatus?' + this._getMachineOrGroupParameter();
      },
      getLines (data) {
        let done = data.NbPiecesDoneDuringShift;
        let goal = data.GoalNowShift;
        if (pulseUtility.isNotDefined(done)) {
          return [];
        }
        if (pulseUtility.isNotDefined(goal) || !(0 < Number(goal))) {
          return [[{ text: String(truncate(done)) }]];
        }
        return [[{
          text: truncate(done) + ' / ' + truncate(goal),
          className: getRateClass(done / goal,
            Number(this.getConfigOrAttribute('thresholdredproduction', 60)),
            Number(this.getConfigOrAttribute('thresholdtargetproduction', 80)))
        }]];
      }
    },
    oee: createOeeType('oee'),
    ooe: createOeeType('ooe'),
    teep: createOeeType('teep'),
    reason: {
      getUrl () {
        return 'CurrentReason?MachineId=' + this.element.getAttribute('machine-id');
      },
      getLines (data) {
        if (data.TooOld || !data.Reason) {
          return [];
        }
        let fragment = { text: data.Reason.Display || data.Reason.Text };
        if (data.Reason.Color) {
          fragment.background = data.Reason.Color;
          fragment.color = pulseUtility.getContrastColor(data.Reason.Color);
        }
        return [[fragment]];
      }
    },
    // Same data as the duration of x-reasonbutton: nothing while the machine is running
    stopduration: {
      getUrl () {
        return 'CurrentReason?MachineId=' + this.element.getAttribute('machine-id')
          + '&Period=running_machinemodecategory&NotRunningOnlyDuration=true';
      },
      getLines (data) {
        if (data.TooOld || !data.PeriodStart) {
          return [];
        }
        let duration = new Date(data.CurrentDateTime) - new Date(data.PeriodStart);
        return [[{ text: pulseUtility.getHoursMinutesDuration(Math.max(0, duration) / 1000) }]];
      }
    },
    // Same data and same thresholds as x-currenticonnextstop
    nextstop: {
      getUrl () {
        return 'CycleProgress?MachineId=' + this.element.getAttribute('machine-id')
          + '&Light=true&IncludeEvents=true';
      },
      getLines (data) {
        if (data.ActiveEvents && (0 < data.ActiveEvents.length)) { // Already stopped
          return [[{ text: pulseUtility.getHoursMinutesDuration(0), className: 'machinevalue-bad' }]];
        }
        if (!data.ComingEvents || (0 == data.ComingEvents.length)) {
          return [];
        }
        let serverNow = Date.now() + pulseConfig.getInt('diffServerTimeMinusNowMSec', 0);
        let seconds = Math.max(0, (new Date(data.ComingEvents[0].DateTime) - serverNow) / 1000);
        let className = '';
        if (seconds < Number(this.getConfigOrAttribute('threshold2', 180))) {
          className = 'machinevalue-bad';
        }
        else if (seconds < Number(this.getConfigOrAttribute('threshold1', 600))) {
          className = 'machinevalue-medium';
        }
        return [[{ text: pulseUtility.getHoursMinutesDuration(seconds), className: className }]];
      }
    },
    // Same data and same configuration as x-currenticoncncalarm
    alarm: {
      getUrl () {
        let url = 'CncAlarm/Current?MachineId=' + this.element.getAttribute('machine-id');
        if ('true' == String(this.getConfigOrAttribute('showIgnoredAlarm', 'false'))) {
          url += '&IncludeIgnored=true';
        }
        else if ('false' == String(this.getConfigOrAttribute('showUnknownAlarm', 'true'))) {
          url += '&KeepFocusOnly=true';
        }
        return url;
      },
      getLines (data) {
        for (const byMachineModule of (data.ByMachineModule || [])) {
          if (byMachineModule.CncAlarms && (0 < byMachineModule.CncAlarms.length)) {
            let alarm = byMachineModule.CncAlarms[0];
            let fragment = { text: alarm.Display, className: 'machinevalue-bad' };
            if (alarm.Color) {
              fragment.background = alarm.Color;
              fragment.color = pulseUtility.getContrastColor(alarm.Color);
            }
            return [[fragment]];
          }
        }
        return [];
      }
    },
    // Tools that are expired (red) or about to expire (orange)
    tools: {
      getUrl () {
        return 'ToolLivesByMachine?MachineId=' + this.element.getAttribute('machine-id');
      },
      getLines (data) {
        let tools = data.Tools || [];
        let expired = tools.filter(tool => tool.Expired);
        let warning = tools.filter(tool => !tool.Expired && tool.Warning);
        let fragments = expired.concat(warning).map(tool => ({
          text: tool.Display,
          className: tool.Expired ? 'machinevalue-bad' : 'machinevalue-medium'
        }));
        if (0 == fragments.length) {
          return [];
        }
        let others = fragments.length - MAX_TOOLS;
        if (0 < others) {
          fragments = fragments.slice(0, MAX_TOOLS);
          fragments.push({ text: '+' + others });
        }
        return [fragments];
      }
    }
  };

  /**
   * Rate of the current shift, from the web service of the plugin Lemoine.Plugin.Oee
   * (same data and same thresholds as x-oeegauge)
   * @param {string} oeeType - oee, ooe or teep
   * @returns {Object}
   */
  function createOeeType (oeeType) {
    return {
      group: true,
      getUrl () {
        return 'Oee/?GroupId=' + encodeURIComponent(this._getMachineOrGroup())
          + '&OeeType=' + oeeType.toUpperCase() + '&Range=CurrentShift';
      },
      getLines (data) {
        if (typeof data.Rate !== 'number') {
          return [[{ text: this.getTranslation('noDataTooOld', 'N/A') }]];
        }
        let defaults = OEE_THRESHOLDS[oeeType];
        return [[{
          text: Math.round(data.Rate * 100) + '%',
          className: getRateClass(data.Rate,
            Number(this.getConfigOrAttribute('thresholdred' + oeeType, defaults.red)),
            Number(this.getConfigOrAttribute('thresholdtarget' + oeeType, defaults.target)))
        }]];
      }
    };
  }

  /**
   * `<x-machinevalue>` — a single live value of a machine, as a compact text
   * (no label) whose font size follows the size of the component: it is made to
   * be embedded in a drawing, for example the SVG of the page plant.
   *
   * Nothing is displayed when there is no value, or in case of error (for
   * example the plugin Lemoine.Plugin.Oee is not installed).
   *
   * @element x-machinevalue
   * @attr {number} machine-id  machine id, required if there is no group
   * @attr {string} group       group id, used when machine-id is not set, for
   *                            the types name, operation, production, oee, ooe and teep
   * @attr {string} value-type  (required) `name`, `operation`, `production`, `oee`, `ooe`,
   *                            `teep`, `reason`, `stopduration`, `nextstop`, `alarm` or `tools`
   * @extends pulseComponent.PulseParamAutoPathRefreshingComponent
   */
  class MachineValueComponent extends pulseComponent.PulseParamAutoPathRefreshingComponent {
    /**
     * Constructor
     * @param  {...any} args Any arguments passed to the base component
     */
    constructor (...args) {
      const self = super(...args);

      self._data = undefined; // Last received data

      // DOM
      self._content = undefined;

      return self;
    }

    /**
     * Definition of the type of value, undefined if value-type is not valid
     */
    get _valueType () {
      let valueType = this.element.getAttribute('value-type');
      return Object.prototype.hasOwnProperty.call(VALUE_TYPES, valueType)
        ? VALUE_TYPES[valueType] : undefined;
    }

    attributeChangedWhenConnectedOnce (attr, oldVal, newVal) {
      super.attributeChangedWhenConnectedOnce(attr, oldVal, newVal);
      switch (attr) {
        case 'machine-id':
        case 'group':
        case 'value-type':
          if (this.isInitialized()) {
            this._clear();
            this.start();
          }
          break;
        default:
          break;
      }
    }

    initialize () {
      // In case of clone, need to be empty
      this.element.replaceChildren();

      this._content = document.createElement('div');
      this._content.className = 'machinevalue-content';
      this.element.appendChild(this._content);

      this.switchToNextContext();
    }

    clearInitialization () {
      this.element.replaceChildren();
      this._content = undefined;
      this._data = undefined;

      super.clearInitialization();
    }

    validateParameters () {
      let valueType = this._valueType;
      if (!valueType) {
        console.error('x-machinevalue: invalid value-type ' + this.element.getAttribute('value-type'));
        this.switchToKey('Error', () => this.displayError('invalid value-type'), () => this.removeError());
        return;
      }

      if (this.element.hasAttribute('machine-id')) {
        // The id of a group is accepted as well in machine-id, only by the types that support it
        if (!valueType.group && !pulseUtility.isInteger(this.element.getAttribute('machine-id'))) {
          this.switchToKey('Error', () => this.displayError(this.getTranslation('error.invalidMachineId', 'Invalid machine-id')), () => this.removeError());
          return;
        }
      }
      else if (!valueType.group || !this.element.hasAttribute('group')) {
        this.setError(this.getTranslation('error.selectMachine', 'Please select a machine')); // delayed error message
        return;
      }

      this.switchToNextContext();
    }

    /**
     * No message: there is no room for it
     */
    displayError (message) {
      this._clear();
    }

    removeError () {
      // The value is displayed again by refresh
    }

    /**
     * Refresh rate in milliseconds (config 'refreshingRate.currentRefreshSeconds', default 10s)
     * @returns {number}
     */
    get refreshRate () {
      if ('name' == this.element.getAttribute('value-type')) {
        return 1000 * NAME_REFRESH_SECONDS;
      }
      return 1000 * Number(this.getConfigOrAttribute('refreshingRate.currentRefreshSeconds', 10));
    }

    _getMachineOrGroup () {
      return this.element.getAttribute('machine-id') || this.element.getAttribute('group');
    }

    _getMachineOrGroupParameter () {
      return (this.element.hasAttribute('machine-id') ? 'MachineId=' : 'GroupId=')
        + encodeURIComponent(this._getMachineOrGroup());
    }

    getShortUrl () {
      return this._valueType.getUrl.call(this);
    }

    refresh (data) {
      this._data = data;
      this._display(this._valueType.getLines.call(this, data));
    }

    _clear () {
      this._data = undefined;
      this._display([]);
    }

    /**
     * Display the lines, and give their number and their length to the styles,
     * that deduce the font size from them and from the size of the component
     *
     * @param {Fragment[][]} lines
     */
    _display (lines) {
      if (!this._content) {
        return;
      }

      let maxWidth = 1;
      let title = [];
      this._content.replaceChildren(...lines.map(fragments => {
        let line = document.createElement('div');
        line.className = 'machinevalue-line';
        let width = 0;
        fragments.forEach((fragment, i) => {
          let text = String(fragment.text ?? '');
          if (0 < i) {
            line.append(' ');
            width += 1;
          }
          let span = document.createElement('span');
          span.textContent = text;
          if (fragment.className) {
            span.classList.add(fragment.className);
          }
          if (fragment.background) {
            span.classList.add('machinevalue-filled');
            span.style.backgroundColor = fragment.background;
            span.style.color = fragment.color;
            width += 1; // padding
          }
          line.append(span);
          width += getTextWidth(text);
        });
        maxWidth = Math.max(maxWidth, width);
        title.push(line.textContent);
        return line;
      }));

      this._content.title = title.join('\n'); // In case the text is small or truncated
      this._content.style.setProperty('--machinevalue-lines', Math.max(1, lines.length));
      this._content.style.setProperty('--machinevalue-width', maxWidth);
    }

    // Callback events

    /**
     * Event callback in case a config is updated
     *
     * @param {*} event
     */
    onConfigChange (event) {
      if ((event.target.config === 'thresholdsupdated') && this._data) {
        this.refresh(this._data);
      }
    }
  }

  pulseComponent.registerElement('x-machinevalue', MachineValueComponent, ['machine-id', 'group', 'value-type']);
})();
