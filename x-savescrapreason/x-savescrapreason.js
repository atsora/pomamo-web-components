// Copyright (C) 2023-2026 Atsora Solutions
//
// SPDX-License-Identifier: Apache-2.0

/**
 * @module x-savescrapreason
 * @requires module:pulseComponent
 * @requires module:pulseUtility
 * @requires module:x-periodtoolbar
 */

import * as pulseComponent from 'pulsecomponent';
import * as pulseUtility from 'pulseUtility';
import * as pulseService from 'pulseService';
import * as pulseRange from 'pulseRange';
import pulseCustomDialog from 'pulseCustomDialog';
import * as pulseDetailsPopup from 'pulsecomponent-detailspopup';
import * as eventBus from 'eventBus';

import 'x-machinedisplay/x-machinedisplay';

(function () {

  /**
   * `<x-savescrapreason>` — form to record a scrap reason and quantity
   * for a machine cycle.
   *
   * Fetches the allowed scrap reasons via
   * `Scrap/Reasons?MachineId=<id>` (`Reasons`: Id, Display, Color, Category
   * Scrap or Fixable) and renders a scrap-reason
   * dropdown plus a quantity input. Confirming POSTs the assignment via
   * `pulseService` and surfaces errors with `pulseCustomDialog` /
   * `pulseDetailsPopup`. Shows the target machine through an embedded
   * `x-machinedisplay`.
   *
   * @element x-savescrapreason
   * @attr {number} machine-id (required) machine id
   * @attr {string} range      ISO datetime range `begin;end` of the cycle slot
   * @extends pulseComponent.PulseParamAutoPathSingleRequestComponent
   */
  class SaveScrapReasonComponent extends pulseComponent.PulseParamAutoPathSingleRequestComponent {
    // [ADDED]: handling value on focus loss
    /**
     * Constructor
     *
     * @param  {...any} args
     */
    constructor(...args) {
      const self = super(...args);

      // DOM references
      self._content = undefined;
      self._messageSpan = undefined;

      self._validParts = 0;

      // Reasons of Scrap/Reasons, undefined until they are drawn
      self._data = undefined;
      // Last data of x-scrapclassification (partsUpdateSignal), applied once the reasons are drawn:
      // the two requests may answer in any order
      self._partsData = undefined;
      self._scrapReportId = undefined;
      // Range of the declaration being saved, for x-modificationmanager
      self._savedRangeString = null;

      return self;
    }

    /**
     * Callback when an attribute changes after connection
     *
     * @param {string} attr - Attribute name
     * @param {string} oldVal - Old value
     * @param {string} newVal - New value
     */
    attributeChangedWhenConnectedOnce(attr, oldVal, newVal) {
      super.attributeChangedWhenConnectedOnce(attr, oldVal, newVal);
      switch (attr) {
        case 'machine-id':
          this.start();
          break;
        default:
          break;
      }
    }

    /**
     * Initialize the component
     */
    initialize() {
      // Clear element in case of clone
      this.element.innerHTML = '';

      // Create DOM - Content
      this._content = document.createElement('div');
      this._content.classList.add('savescrapreason-content');
      this.element.appendChild(this._content);

      this._buildUI();

      // Create DOM - Loader
      let loader = document.createElement('div');
      loader.classList.add('pulse-loader');
      loader.innerHTML = this.getTranslation('loadingDots', 'Loading...');
      loader.style.display = 'none';
      let loaderDiv = document.createElement('div');
      loaderDiv.classList.add('pulse-loader-div');
      loaderDiv.appendChild(loader);
      this.element.appendChild(loaderDiv);

      // Create DOM - Message for errors
      this._messageSpan = document.createElement('span');
      this._messageSpan.classList.add('pulse-message');
      let messageDiv = document.createElement('div');
      messageDiv.classList.add('pulse-message-div');
      messageDiv.appendChild(this._messageSpan);
      this.element.appendChild(messageDiv);

      // Listener
      eventBus.EventBus.removeEventListenerBySignal(this, 'partsUpdateSignal');
      eventBus.EventBus.addEventListener(this,
        'partsUpdateSignal',
        'scrap-context',
        this._onPartsUpdate.bind(this));

      // Initialization OK => switch to next context
      this.switchToNextContext();

      return;
    }

    /**
     * Build the user interface with reason list and action buttons
     */
    _buildUI() {

      let panel = document.createElement('div');
      panel.classList.add('savescrapreason-panel');

      let cellsList = document.createElement('ul');
      cellsList.classList.add('savescrapreason-cells-list');
      panel.appendChild(cellsList);

      this._content.appendChild(panel);

      let buttonContent = document.createElement('div');
      buttonContent.classList.add('savescrapreason-button-content');

      let submitButton = document.createElement('button');
      submitButton.classList.add('savescrapreason-submit-button');
      submitButton.innerHTML = this.getTranslation('submitbutton', 'Submit');
      submitButton.addEventListener('click', (e) => {
        this._savereasons();
      });
      buttonContent.appendChild(submitButton);

      let detailsButton = document.createElement('button');
      detailsButton.classList.add('savescrapreason-details-button');
      detailsButton.innerHTML = this.getTranslation('detailsbutton', 'With details');
      detailsButton.addEventListener('click', (e) => {
        this._getDetailsAndSave();
      });
      buttonContent.appendChild(detailsButton);

      this._content.appendChild(buttonContent);
    }

    /**
    * Post the selected reason to ReasonSave/Post for the active range
    *
    * @param {string} [details] - Optional details/comments for the scrap reasons
    */
    _savereasons(details) {
      let machineId = Number(this.element.getAttribute('machine-id'));

      let range = this.element.getAttribute('range');

      // path ends with '/', as in x-savereason
      let url = this.getConfigOrAttribute('path', '') + 'Scrap/ScrapSave/Post'
        + '?MachineId=' + machineId;


      let timeout = this.timeout;
      let reasons = [];
      let validCountInput = this.element.querySelector('.savescrapreason-validcount-input');
      if (!validCountInput) { // Reasons not received yet
        return;
      }
      // The service expects integers: the value of an input is a string
      let postData = { 'Range': range, 'ValidCount': parseInt(validCountInput.value) || 0 };
      if (details) postData.Details = details;

      this.element.querySelectorAll('.savescrapreason-cell-box').forEach((box) => {
        let input = box.querySelector('input.savescrapreason-cell-input');
        let count = parseInt(input.value) || 0;
        if (box.hasAttribute('reason-id')) {
          if (count > 0) {
            reasons.push({
              'Id': Number(box.getAttribute('reason-id')),
              'Number': count
            });
          }
        }
      });

      postData.Reasons = reasons;

      if (this._scrapReportId) {
        postData.Id = this._scrapReportId;
      }

      this._savedRangeString = range;

      // The dialog is closed once the declaration is saved (_saveSuccess):
      // after an error, the input is kept so that it can be corrected and sent again
      pulseService.postAjax(0, url,
        postData,
        timeout,
        function (ajaxToken, data) {
          this._saveSuccess(ajaxToken, data, machineId);
        }.bind(this),
        this._saveError.bind(this),
        this._saveFail.bind(this));
    }

    /**
     * Open a dialog to collect details then save the reasons
     */
    _getDetailsAndSave() {
      let reasonName = this.getTranslation('scrapreasons', 'scrap classification');
      let range = this.element.getAttribute('range') || '';
      pulseDetailsPopup.openReasonCommentDialog(this, null, reasonName, range, true, undefined,
        (_classificationId, details, _reasonData) => this._savereasons(details));
    }


    /**
     * Handle successful save operation and record modification
     *
     * @param {number} ajaxToken - Token identifying the request
     * @param {Object} data - Response data containing revision information
     * @param {number} machid - Machine ID
     */
    _saveSuccess(ajaxToken, data, machid) {
      console.log('_saveSuccess');

      // Before the modification is recorded: x-scrapstatus then waits for the end of this revision
      eventBus.EventBus.dispatchToAll('scrapDeclarationEvent', {
        machineid: machid,
        revisionid: (data && data.Revision) ? data.Revision.Id : undefined
      });

      // Store modification (align with x-savereason)
      if (this._savedRangeString && data && data.Revision) {
        console.info('Scrap revision id=' + data.Revision.Id);
        let rangeObj = pulseRange.createDateRangeFromString(this._savedRangeString);
        try {
          pulseUtility.getOrCreateSingleton('x-modificationmanager')
            .addModification(data.Revision.Id, 'reason', machid, [rangeObj]);
        } catch (e) {
          console.warn('x-savescrapreason: unable to push modification', e);
        }
      }
      this._savedRangeString = null;

      pulseCustomDialog.close('.customeDialog-scrapclassification');
    }

    /**
     * Handle error response from save operation
     *
     * @param {number} ajaxToken - Token identifying the request
     * @param {Object} data - Error response data
     */
    _saveError(ajaxToken, data) {
      let errorMessage = 'Error';
      if (typeof data === 'undefined') {
        errorMessage = 'undefined error data';
      }
      else {
        let status = data.Status;
        if (typeof status === 'undefined') {
          errorMessage = 'undefined error data status';
        }
        else {
          // Message of the web service, for example a refused range
          errorMessage = data.ErrorMessage || `unknown status ${status}`;
        }
      }
      pulseCustomDialog.openDialog(errorMessage, { type: 'Error' });
      return;
    }

    /**
     * Handle network or transport failure from save operation
     *
     * @param {number} ajaxToken - Token identifying the request
     * @param {string} url - URL that was being requested
     * @param {boolean} isTimeout - Whether the failure was due to timeout
     * @param {string} xhrStatus - XHR status code/message
     */
    _saveFail(ajaxToken, url, isTimeout, xhrStatus) {
      if (isTimeout) {
        pulseCustomDialog.openDialog(this.getTranslation('timeoutError', 'Timeout'), { type: 'Error' });
      }
      else {
        let message = pulseService.getAjaxErrorMessage(xhrStatus);
        pulseCustomDialog.openDialog(message, { type: 'Error' });
      }
    }

    /**
     * Callback of partsUpdateSignal (x-scrapclassification): keep the data,
     * and apply it once the reasons are drawn
     *
     * @param {Object} event - Event containing parts count and scrap report data
     */
    _onPartsUpdate(event) {
      this._partsData = event.target;
      this._updateUI();
    }

    /**
     * Update the UI with the last parts data, if the reasons are already drawn
     */
    _updateUI() {
      let partsData = this._partsData;
      if (!partsData || !this._content) {
        return;
      }
      let validCount = this.element.querySelector('.savescrapreason-validcount-input');
      if (!validCount) { // Reasons not drawn yet: applied by _drawReasons
        return;
      }
      this.element.querySelectorAll('.savescrapreason-cell-input').forEach((input) => {
        input.value = '0';
        input.setAttribute('oldValue', 0);
      });
      validCount.value = partsData.ValidCount;
      this._validParts = partsData.ValidCount;

      // A period with no report yet: a new report, not the update of the report of the previous displayed period
      this._scrapReportId = undefined;
      if (partsData.ScrapReport) {
        this._scrapReportId = partsData.ScrapReport.Id;
        // Reasons of the existing report (Scrap/At): { Reason: { Id, Display... }, Quantity }
        for (const scrapReason of (partsData.ScrapReport.Reasons || [])) {
          if (!scrapReason.Reason) {
            continue;
          }
          let box = this.element.querySelector(`.savescrapreason-cell-box[reason-id="${scrapReason.Reason.Id}"]`);
          let reasonInput = box ? box.querySelector('input.savescrapreason-cell-input') : null;
          if (reasonInput) {
            reasonInput.value = scrapReason.Quantity;
            reasonInput.setAttribute('oldValue', scrapReason.Quantity);
          }
        }
      }
    }

    /**
     * Clear initialization
     */
    clearInitialization() {
      // Clear DOM
      this.element.innerHTML = '';

      this._content = undefined;
      this._messageSpan = undefined;
      this._data = undefined;
      this._partsData = undefined;
      this._scrapReportId = undefined;

      super.clearInitialization();
    }

    /**
     * Validate required parameters
     */
    validateParameters() {
      if (!this.element.hasAttribute('machine-id')) {
        this.setError(this.getTranslation('error.selectMachine', 'Please select a machine'));
        return;
      }

      if (!pulseUtility.isInteger(this.element.getAttribute('machine-id'))) {
        this.switchToKey('Error', () => this.displayError(this.getTranslation('error.invalidMachineId', 'Invalid machine-id')), () => this.removeError());
        return;
      }

      this.switchToNextContext();
    }

    /**
     * Get the URL for data request
     *
     * @returns {string} URL
     */
    getShortUrl() {
      let url = 'Scrap/Reasons?MachineId=' + this.element.getAttribute('machine-id');
      return url;
    }

    /**
     * Refresh with data from server
     *
     * @param {Object} data - Server response
     */
    refresh(data) {
      this._data = (data && data.Reasons) ? data.Reasons : [];
      this._drawReasons();
    }

    /**
     * Draw all reason tiles including valid parts counter
     */
    _drawReasons() {
      // Drawn again on a restart (machine change...): no duplicated tile
      this._clearPanel();
      let cellsList = this._content.querySelector('.savescrapreason-cells-list');

      let cellItem = document.createElement('li');
      cellItem.classList.add('savescrapreason-cell-item');

      let box = document.createElement('div');
      box.classList.add('savescrapreason-cell-box');
      box.style.borderLeftColor = '#2e7d32';

      let boxText = document.createElement('div');
      boxText.classList.add('savescrapreason-cell-box-text');

      let spanText = document.createElement('span');
      spanText.classList.add('savescrapreason-cell-text');
      spanText.innerHTML = this.getTranslation('validparts', 'Valid parts');
      boxText.appendChild(spanText);

      box.appendChild(boxText);

      let boxInput = document.createElement('div');
      boxInput.classList.add('savescrapreason-cell-box-input');

      let input = document.createElement('input');
      input.type = 'number';
      input.readOnly = true;
      // Class, not id: found from this.element, whatever the other elements of the page
      input.classList.add('savescrapreason-cell-input', 'savescrapreason-validcount-input');
      input.value = '0';
      boxInput.appendChild(input);

      box.appendChild(boxInput);

      cellItem.appendChild(box);

      cellsList.appendChild(cellItem);

      for (const reason of this._data) {
        this._drawCell(reason, false);
      }

      // No reason: say it, else the dialog shows only the valid parts, with nothing to click
      if (this._data.length == 0) {
        let noReasonItem = document.createElement('li');
        noReasonItem.classList.add('savescrapreason-noreason');
        noReasonItem.innerHTML = this.getTranslation('noreason', 'No scrap reason is configured for this machine');
        cellsList.appendChild(noReasonItem);
      }

      // Data of x-scrapclassification received before the reasons
      this._updateUI();
    }

    /**
     * Render a single tile cell (group or reason)
     * @param {Object} reason
     */
    _drawCell(reason) {
      let cellsList = this._content.querySelector('.savescrapreason-cells-list');

      let cellItem = document.createElement('li');
      cellItem.classList.add('savescrapreason-cell-item');

      let box = document.createElement('div');
      box.classList.add('savescrapreason-cell-box');
      box.style.borderLeftColor = reason.Color;

      let boxText = document.createElement('div');
      boxText.classList.add('savescrapreason-cell-box-text');

      let spanText = document.createElement('span');
      spanText.classList.add('savescrapreason-cell-text');
      spanText.innerHTML = reason.Display;
      boxText.appendChild(spanText);

      box.appendChild(boxText);

      let boxInput = document.createElement('div');
      boxInput.classList.add('savescrapreason-cell-box-input');

      let minus = document.createElement('i');
      minus.classList.add('fa-solid', 'fa-minus');
      minus.addEventListener('click', (e) => {
        let currentValue = parseInt(input.value) || 0;
        if (currentValue > 0) {
          input.value = currentValue - 1;
          input.setAttribute('oldValue', input.value);
          this._updateValidParts(1, reason.Category);
        }
      });
      boxInput.appendChild(minus);

      let input = document.createElement('input');
      input.type = 'number';
      input.classList.add('savescrapreason-cell-input');
      input.value = '0';
      // No id (a number, which may be the id of another element of the page): the reason is in reason-id of the box
      input.setAttribute('oldValue', 0);
      input.addEventListener('change', (e) => {
        let currentValue = parseInt(e.target.value) || 0;
        if (currentValue < 0) {
          input.value = 0;
          this._updateValidParts(parseInt(input.getAttribute('oldValue')), reason.Category);
        }
        else if (currentValue > this._validParts && currentValue > parseInt(input.getAttribute('oldValue'))) {
          input.value = parseInt(input.getAttribute('oldValue')) + this._validParts;
          this._updateValidParts(-this._validParts, reason.Category);
        }
        else if (currentValue > parseInt(input.getAttribute('oldValue'))) {
          this._updateValidParts(-(currentValue - parseInt(input.getAttribute('oldValue'))), reason.Category);
        }
        else {
          this._updateValidParts(parseInt(input.getAttribute('oldValue')) - currentValue, reason.Category);
        }
        input.setAttribute('oldValue', input.value);
      });
      boxInput.appendChild(input);

      let plus = document.createElement('i');
      plus.classList.add('fa-solid', 'fa-plus');
      plus.addEventListener('click', (e) => {
        let currentValue = parseInt(input.value) || 0;
        if (this._validParts > 0) {
          input.value = currentValue + 1;
          input.setAttribute('oldValue', input.value);
          this._updateValidParts(-1, reason.Category);
        }
      });
      boxInput.appendChild(plus);

      box.appendChild(boxInput);

      box.setAttribute('reason-id', reason.Id);
      box.setAttribute('reason-text', reason.Display);

      cellItem.appendChild(box);

      cellsList.appendChild(cellItem);
    }

    /**
     * Clear all tiles from the panel
     */
    _clearPanel() {
      let cellsList = this._content.querySelector('.savescrapreason-cells-list');
      cellsList.innerHTML = '';
    }

    /**
     * Update the valid parts count and dispatch event to other components
     *
     * @param {number} value - Amount to add/subtract from valid parts count
     * @param {string} category - Non-conformance category for event dispatching
     */
    _updateValidParts(value, category) {
      let validCount = this.element.querySelector('.savescrapreason-validcount-input');
      this._validParts += value;
      if (validCount) {
        validCount.value = this._validParts;
      }

      let signal = category + 'UpdateSignal';
      eventBus.EventBus.dispatchToContext(signal,
        'scrap-context',
        -value);
    }

    /**
     * Display error message
     *
     * @param {string} message - Error message
     */
    displayError(message) {
      this._messageSpan.innerHTML = message;
      console.error('x-savescrapreason : ' + message);
    }

    /**
     * Remove error message
     */
    removeError() {
      this._messageSpan.innerHTML = '';
    }
  }

  pulseComponent.registerElement('x-savescrapreason', SaveScrapReasonComponent, ['machine-id', 'range']);
})();
