// Copyright (C) 2009-2023 Lemoine Automation Technologies
// Copyright (C) 2023-2026 Atsora Solutions
//
// SPDX-License-Identifier: Apache-2.0

/**
 * @module x-observationstatebar
 * @requires module:pulsecomponent
 * @requires module:pulseUtility
 * @requires module:pulseRange
 * @requires module:pulseDetailsPopup
 */

import * as pulseUtility from 'pulseUtility';
import * as pulseRange from 'pulseRange';
import * as pulseComponent from 'pulsecomponent';
import * as pulseDetailsPopup from 'pulsecomponent-detailspopup';
import * as pulseSvg from 'pulseSvg';
import * as eventBus from 'eventBus';

import 'x-revisionprogress/x-revisionprogress';

(function () {

  /**
   * `<x-observationstatebar>` — timeline bar showing observation-state slots
   * for one machine over a date range.
   *
   * Polls `ObservationStateSlots?MachineId=<id>&Range=<range>` and renders
   * one colored SVG segment per slot proportional to the range. Clicks open
   * the details view through `pulseDetailsPopup` (`showdetails` / `showpopup`
   * configs select an in-place details page or a floating popup). Pending
   * modifications matching the current machine append an
   * `x-revisionprogress` over the affected sub-range and trigger a reload
   * once their `pendingModifications === 0`. Reacts to
   * `dateTimeRangeChangeEvent` on `period-context` (dispatches
   * `askForDateTimeRangeEvent` if the range is missing) and to
   * `machineIdChangeSignal` on `machine-context`. Height comes from the
   * `height` attribute, otherwise `tagConfig` / default.
   *
   * @element x-observationstatebar
   * @attr {number} machine-id      (required) machine id
   * @attr {number} height          pixel height of the bar
   * @attr {string} range           ISO datetime range `begin;end`
   * @attr {string} period-context  event-bus context for `dateTimeRangeChangeEvent`
   * @attr {string} machine-context event-bus context for `machineIdChangeSignal`
   * @extends pulseComponent.PulseParamAutoPathRefreshingComponent
   */
  class ObservationStateBarComponent extends pulseComponent.PulseParamAutoPathRefreshingComponent {
    /**
     * Constructor
     *
     * @param  {...any} args
     */
    constructor(...args) {
      const self = super(...args);

      // Global configurations
      // - On going refresh rate
      self._refreshRate = 60; // Default

      // Parameters
      self._barwidth = 100; // default

      self._range = undefined;

      self._height = undefined;

      // Internal data
      self._returnedRange = undefined;
      self._data = undefined;

      // Map [revisionid] = {revisionid,range,kind,machineid,initModifications,pendingModifications}
      // How to use map : https://www.zendevs.xyz/les-nouveaux-objets-set-et-map-en-javascript-es6/
      self._mapOfModifications = new Map();

      return self;
    }

    /********** CONTENT **********/
    /**
     * Content div of the component
     *
     * @return {jQuery} Content div of the component
     */
    get content () { return this._content; }

    /********** WIDTH **********/
    /**
     * @return {number} Width of the content
     */
    get barwidth () {
      let width = this.content ? this.content.offsetWidth : 0;
      if (width) {
        this._barwidth = width;
      }
      return this._barwidth;
    }

    /********** HEIGHT **********/
    /**
    * Minimum height in pixels: 5px
    *
    * @return {number} Minimum height in pixels
    */
    get minHeight () { return 5; }

    /**
     * Default height in pixels: 20px
     *
     * @return {number} Default height in pixels
     */
    get defaultHeight () { return 20; }

    /* Set automatically the _height member from the HTML attribute or the configuration */
    _setAutoHeight () {
      this._height = this.getConfigOrAttribute('height', this.defaultHeight);
      if (!pulseUtility.isNumeric(this._height)) {
        this._height = this.defaultHeight;
      }
      else {
        this._height = Number(this._height);
      }
      if (this._height < this.minHeight) {
        this._height = this.minHeight;
      }
      // Resize content
      let c = this.content;
      if (typeof c !== 'undefined') {
        c.style.height = this._height + 'px';
      }
    }

    /********** RANGE **********/
    _setRangeFromAttribute () {
      if (this.element.hasAttribute('range')) {
        let attr = this.element.getAttribute('range');
        let range = pulseRange.createDateRangeFromString(attr);
        if (!range.isEmpty()) {
          this._setRangeAndUpdateRefreshRate(range);
        }
      }
    }
    _setRangeAndUpdateRefreshRate (range) {
      this._range = range;
      this._setAutoRefreshRate();
    }

    /********** REFRESH RATE **********/

    _setAutoRefreshRate () {
      let updateSecondsMinimum = Number(this.getConfigOrAttribute('refreshingRate.barMinimumRefreshSeconds', 10));
      let updateSecondsFor1DayDisplay = Number(this.getConfigOrAttribute('refreshingRate.barDailyRefreshSeconds', 60)); // 1 minute ~= each time there is a new pixel

      let durationInHours = parseInt((this._range.upper - this._range.lower) / 1000) / 3600.0;
      this._refreshRate = durationInHours * updateSecondsFor1DayDisplay / 24.0 * 1000;
      if (this._refreshRate < updateSecondsMinimum * 1000) {
        this._refreshRate = updateSecondsMinimum * 1000;
      }
    }

    /**
     * Refresh rate in ms
     *
     * @return {number} Refresh rate in ms
     */
    get refreshRate () {
      if ((this._range.upper < new Date()) && pulseRange.equalsDefault(this._returnedRange, this._range)) { // Past period completed
        let pastRefreshRateInSeconds = 60
          * Number(this.getConfigOrAttribute('refreshingRate.barPastChangingDataRefreshMinutes', 5));

        console.assert(typeof (pastRefreshRateInSeconds) != 'undefined', 'invalid past refresh rate');
        return pastRefreshRateInSeconds * 1000;
      }
      else { // On going or past period not completed
        console.assert(typeof (this._refreshRate) != 'undefined', 'invalid refresh rate');
        return this._refreshRate;
      }
    }

    /**
     * Delay in ms before switching to a transient error.
     * Default is 5 minutes.
     *
     * @return {number} Delay in ms
     */
    get transientErrorDelay () {
      switch (this.stateContext) {
        case 'Load':
        case 'Reload':
          return super.transientErrorDelay;
        default:
          if ((this._range.upper < new Date()) && pulseRange.equalsDefault(this._returnedRange, this._range)) { // Past period completed
            return 60 * Number(this.getConfigOrAttribute('stopRefreshingRate.pastDataFreezeMinutes', 60)) * 1000;
          }
          else {
            return super.transientErrorDelay;
          }
      }
    }


    /**
     * @override
     */
    attributeChangedWhenConnectedOnce (attr, oldVal, newVal) {
      super.attributeChangedWhenConnectedOnce(attr, oldVal, newVal);
      if (attr == 'machine-id') {
        // For progress : update _mapOfModifications
        let modifMgr = document.body.querySelector('x-modificationmanager');
        if (modifMgr) {
          this._mapOfModifications = modifMgr.getModifications('MST',
            this.element.getAttribute('machine-id'));

          // + REMOVE others with old machineid ? + create progress ? -> TODO later !
        }

        this.start();
      }
      if (attr == 'height') {
        this._setAutoHeight();
      }
      if (attr == 'range') {
        if (!pulseUtility.isNotDefined(newVal)) {
          this._setRangeFromAttribute();
          this.start();
        }
      }
      if ('period-context' == attr) {
        if (this.isInitialized()) {
          if (undefined != oldVal) {
            eventBus.EventBus.removeEventListenerBySignal(this, 'dateTimeRangeChangeEvent');
          }
          eventBus.EventBus.addEventListener(this, 'dateTimeRangeChangeEvent', newVal,
            this.onDateTimeRangeChange.bind(this));
        }
        this.start();
      }
      if (('machine-context' == attr) && this.isInitialized()) {
        if (this.isInitialized()) {
          if (undefined != oldVal) {
            eventBus.EventBus.removeEventListenerBySignal(this, 'machineIdChangeSignal');
          }
          eventBus.EventBus.addEventListener(this,
            'machineIdChangeSignal', newVal,
            this.onMachineIdChange.bind(this));
          // Not necessarily to add this.start() because it will be restarted when the machineid will be updated
        }
      }
    }


    /**
     * @override
     */
    getShortUrl () {
      let url = 'ObservationStateSlots?MachineId=' + this.element.getAttribute('machine-id');
      url += '&Range=' + pulseUtility.convertDateRangeForWebService(this._range);
      /* To add once done :
      if (this.stateContext == 'Reload') {
        url += '&Cache=No';
      }*/
      return url;
    }

    /**
     * Initialize the component
     */
    initialize () {
      this.addClass('pulse-slotbar');

      this._setRangeFromAttribute();
      this._setAutoHeight();

      // In case of clone, need to be empty :
      this.element.replaceChildren();

      // create DOM
      // HTML structure - Content
      this._content = document.createElement('div');
      this._content.className = 'observationstatebar-content pulse-bar-content';
      this._content.style.height = this._height + 'px';
      // HTML structure - Loader
      let loader = document.createElement('div');
      loader.className = 'pulse-loader';
      loader.innerHTML = this.getTranslation('loadingDots', 'Loading...');
      loader.style.display = 'none';
      let loaderDiv = document.createElement('div');
      loaderDiv.className = 'pulse-loader-div';
      loaderDiv.appendChild(loader);
      this._content.appendChild(loaderDiv);

      // Create DOM - message for error
      this._messageSpan = document.createElement('span');
      this._messageSpan.className = 'pulse-message';
      this._messageSpan.innerHTML = '';
      let messageDiv = document.createElement('div');
      messageDiv.className = 'pulse-message-div';
      messageDiv.appendChild(this._messageSpan);
      this._content.appendChild(messageDiv);

      this.element.classList.add('observationstatebar');
      this.element.appendChild(this._content);
      //window.addEventListener('resize', () => this.draw());

      // Dispatchers
      if (this.element.hasAttribute('period-context')) {
        eventBus.EventBus.addEventListener(this,
          'dateTimeRangeChangeEvent',
          this.element.getAttribute('period-context'),
          this.onDateTimeRangeChange.bind(this));
      }
      else {
        eventBus.EventBus.addGlobalEventListener(this,
          'dateTimeRangeChangeEvent',
          this.onDateTimeRangeChange.bind(this));
      }
      if (this.element.hasAttribute('machine-context')) {
        eventBus.EventBus.addEventListener(this,
          'machineIdChangeSignal',
          this.element.getAttribute('machine-context'),
          this.onMachineIdChange.bind(this));
      }

      // Get modifications and create listener
      let modifMgr = document.body.querySelector('x-modificationmanager');
      if (modifMgr) {
        this._mapOfModifications = modifMgr.getModifications('MST',
          this.element.getAttribute('machine-id'));

        // TODO Later + create progress ?
      }
      eventBus.EventBus.addGlobalEventListener(this,
        'modificationEvent', this.onModificationEvent.bind(this));

      this.switchToNextContext();
    }

    clearInitialization () {
      // Parameters
      // DOM
      this.cleanContent(); // clean svg
      this.element.replaceChildren();

      this._messageSpan = undefined;
      this._content = undefined;

      super.clearInitialization();
    }

    /**
     * Reset the component
     */
    reset () {
      this.cleanContent();
      this.removeError();

      this.switchToNextContext();
    }

    /**
     * Validate the (event) parameters
     */
    validateParameters () {
      if (!this.element.hasAttribute('machine-id')) {
        console.log('waiting attribute machine-id in ObservationStateBarComponent.element');
        this.setError(this.getTranslation('error.selectMachine', 'Please select a machine')); // delayed error message
        return;
      }
      if (!pulseUtility.isInteger(this.element.getAttribute('machine-id'))) {
        console.error('invalid attribute machine-id in ObservationStateBarComponent.element');
        this.switchToKey('Error', () => this.displayError(this.getTranslation('error.invalidMachineId', 'Invalid machine-id')), () => this.removeError());
        return;
      }

      this._setRangeFromAttribute();

      // Check the range is valid
      if (this._range == undefined) {
        console.log('waiting attribute range in ObservationStateBarComponent.element');
        if (this.element.hasAttribute('period-context')) {
          eventBus.EventBus.dispatchToContext('askForDateTimeRangeEvent',
            this.element.getAttribute('period-context'));
        }
        else {
          eventBus.EventBus.dispatchToAll('askForDateTimeRangeEvent');
        }
        this.setError(this.getTranslation('error.missingRange', 'Missing range'));
        return;
      }

      if (this._range.isEmpty()) {
        console.error('empty range');
        if (this.element.hasAttribute('period-context')) {
          eventBus.EventBus.dispatchToContext('askForDateTimeRangeEvent',
            this.element.getAttribute('period-context'));
        }
        else {
          eventBus.EventBus.dispatchToAll('askForDateTimeRangeEvent');
        }
        this.setError(this.getTranslation('error.emptyRange', 'Empty range'));
        return;
      }

      // All the parameters are ok, switch to the next context
      this.switchToNextContext();
    }

    /**
     * @override
     */
    manageSuccess (data) {
      let range = this._range;
      /*this._returnedRange = pulseRange.createDateRangeFromString(data.Range);

      // Probably not required, but in case the range is not defined, or one of its bound is not valid, get the range from data
      if ((typeof range !== 'undefined') && (range.isEmpty() || isNaN(range.lower) || isNaN(range.upper))) {
        if (data.Range) {
          console.warn(`x-observationstatebar:refresh - no begin or end in range - get range=${data.Range} from data`);
          range = pulseRange.createDateRangeFromString(data.Range);
        }
        else {
          console.error('x-observationstatebar:refresh - no range');
          this.switchToKey('Error');
          return;
        }
      }*/

      this.switchToNextContext(() => this.refreshRangeData(range, data));
    }

    refreshRangeData (range, data) {
      this._data = new Array();
      let barbegin = range.lower;
      let barend = range.upper;

      for (let block of data.ObservationStateSlots) {
        let blockRange = pulseRange.createDateRangeFromString(block.Range);
        let iBegin = blockRange.lower;
        if ((iBegin == null) || (iBegin < barbegin)) {
          // Manage start before begin of bar AND no begin defined
          iBegin = barbegin
        }
        let iEnd = blockRange.upper;
        let iEndisDate = iEnd instanceof Date;
        if (iEndisDate)
          iEndisDate = (iEnd.toString() != 'Invalid Date');
        if (!iEndisDate || (barend < iEnd)) {
          // Manage end after end of bar AND no end defined
          iEnd = barend;
        }

        let slot = new Object();
        slot.beginPercent = (Math.max(barbegin, iBegin) - barbegin) / (barend - barbegin);
        slot.widthPercent = (Math.min(barend, iEnd) - Math.max(barbegin, iBegin)) / (barend - barbegin);
        slot.durationInSec = (iEnd.valueOf() - iBegin.valueOf()) / 1000;
        slot.range = blockRange;

        slot.display = block.Display;
        slot.bgColor = block.BgColor;
        slot.fgColor = block.FgColor;
        //slot.patternName = block.PatternName; Not used anymore
        slot.patternColor = block.PatternColor;

        this._data.push(slot);
      }
      this.draw();
    }

    cleanContent () {
      if (typeof this.content === 'undefined') {
        return;
      }
      let oldSvg = this.element.querySelector('.observationstatebar-svg');
      if (oldSvg) {
        oldSvg.remove();
      }
    }

    /**
     * @draw
     */
    draw () {
      this.cleanContent();

      // HIDE BAR if no data
      if (!this._data || this._data.length == 0) {
        this.content.style.display = 'none';
        return;
      }
      else {
        this.content.style.display = '';
      }

      // Use the actual rendered height (CSS may override the vanilla DOM-set height via flex layout)
      // to avoid non-uniform SVG scaling with preserveAspectRatio:none
      let actualHeight = this.content.clientHeight || this._height;

      let svg = document.createElementNS(pulseSvg.get_svgNS(), 'svg');
      //svg.setAttribute('width', this.barwidth); // NO ! for auto-adapt
      svg.setAttribute('height', actualHeight);
      svg.setAttribute('viewBox', '0 0 '
        + this.barwidth + ' ' + actualHeight);
      svg.setAttribute('preserveAspectRatio', 'none');
      svg.setAttribute('class', 'observationstatebar-svg');
      let contents = this.element.getElementsByClassName('pulse-bar-content');
      if (contents.length > 0) {
        contents[0].prepend(svg); // Before message
      }
      if (this._data) {
        for (let i = 0; i < this._data.length; i++) {
          let range = this._data[i].range;
          if (!this._isRangeInModifications(range)) {
            let x = this.barwidth * this._data[i].beginPercent;
            let width = this.barwidth * this._data[i].widthPercent;

            let topBarHeight = actualHeight;
            let bottomBarHeight = 0;
            if (!pulseUtility.isNotDefined(this._data[i].patternColor)) {
              topBarHeight = actualHeight * 3.0 / 4.0;
              bottomBarHeight = actualHeight / 4.0;
            }

            // CREATE GROUP (to display rect AND text)
            let g = document.createElementNS(pulseSvg.get_svgNS(), 'g');
            g.setAttribute('width', width);
            g.setAttribute('height', topBarHeight);
            g.setAttribute('range', range.toString(d => d.toISOString()));
            g.onclick = evt => this.onClick(evt, range);

            // CREATE SVG
            let rect = document.createElementNS(pulseSvg.get_svgNS(), 'rect');
            rect.setAttribute('x', x);
            rect.setAttribute('y', 0);
            rect.setAttribute('width', width);
            rect.setAttribute('height', topBarHeight);
            rect.setAttribute('fill', this._data[i].bgColor);
            g.appendChild(rect);

            // Add Text
            let textToDisplay = this._data[i].display;

            let display = document.createElementNS(pulseSvg.get_svgNS(), 'text');
            display.setAttribute('x', x + width / 2);
            display.setAttribute('y', 0 + actualHeight * 0.58); // 0.66=OK for all browsers excepted Safari / 0.5 = best value for Safari
            display.setAttribute('fill', this._data[i].fgColor);
            display.setAttribute('text-anchor', 'middle');
            display.setAttribute('alignment-baseline', 'central');
            display.setAttribute('font-size', topBarHeight / 2 + 1); // + 1 to make font bigger
            display.setAttribute('font-weight', 'bold');
            //display.setAttribute('preserveAspectRatio','xMidYMid meet');
            //display.innerHTML = textToDisplay; // Mozilla&Chrome = OK - IE11=KO
            display.textContent = textToDisplay;

            g.appendChild(display);

            if (!pulseUtility.isNotDefined(this._data[i].patternColor)) {
              // Add "Pattern" -> bottom bar
              let bottomRect = document.createElementNS(pulseSvg.get_svgNS(), 'rect');
              bottomRect.setAttribute('x', x);
              bottomRect.setAttribute('y', topBarHeight);
              bottomRect.setAttribute('width', width);
              bottomRect.setAttribute('height', bottomBarHeight);
              bottomRect.setAttribute('fill', this._data[i].patternColor);
              g.appendChild(bottomRect);
            }

            svg.appendChild(g);

            // Resize displayed text
            let textLength = display.getComputedTextLength();
            if (textLength > width) {
              //display.setAttribute('textLength', width); // Stretches text across full width
              //display.setAttribute('lengthAdjust','spacing');

              if (width < 25 || textToDisplay.length < 6) {
                textToDisplay = '';
                display.textContent = textToDisplay;
              }
              // Add "..."
              while (textLength > width && textToDisplay.length > 6) {
                textToDisplay = textToDisplay.slice(0, textToDisplay.length - 2);
                if (textToDisplay.length < 6) {
                  textToDisplay = '';
                  //display.innerHTML = textToDisplay;
                  display.textContent = textToDisplay;
                }
                else {
                  textToDisplay = textToDisplay.slice(0, textToDisplay.length - 3);
                  //display.innerHTML = textToDisplay + '...';
                  display.textContent = textToDisplay + '...';
                }
                textLength = display.getComputedTextLength();
              }
            }
          }
        }
      }
    }

    /**
     * @override
     */
    manageError (data) {
      this._returnedRange = undefined;
      super.manageError(data);
    }

    /**
     * @override
     */
    manageFailure (isTimeout, xhrStatus) {
      this._returnedRange = undefined;
      super.manageFailure(isTimeout, xhrStatus);
    }

    /**
     * @override
     */
    displayError (text) {
      if (typeof text == 'undefined') {
        return; // No message to display, do not display any error
        // This is the case when no date/time range has been received yet
      }
      if (typeof this._messageSpan !== 'undefined') {
        if (this._height > 20)
          this._messageSpan.innerHTML = text;
      }

      // Remove the content div' SVG
      /*if (typeof this.content !== 'undefined') {
        let oldSvg = this.content.querySelector('.observationstatebar-svg');
        if (oldSvg) oldSvg.remove();
      }*/
    }

    /**
     * @override
     */
    removeError () {
      if (typeof this._messageSpan !== 'undefined') {
        this._messageSpan.innerHTML = '';
      }
    }

    /** Check if range is in modification list */
    _isRangeInModifications (range) {
      for (let modif of this._mapOfModifications) { // kind, machineid == ok
        for (let i = 0; i < modif[1].ranges.length; i++) {
          if (pulseRange.overlaps(modif[1].ranges[i], range)) {
            if (modif[1].pendingModifications != 0)
              return true;
          }
        }
      }
      return false;
    }

    /**
     * Event bus callback triggered when a reload message is received
     *
     * @param {Object} event includes :
     * revision-id, machineid, kind, range,
     * initModifications: undefined, // pending modifications the first time
     * pendingModifications: undefined // pending modifications 'now'
     */
    onModificationEvent (event) {
      let modif = event.target;
      if (event.target.kind != 'MST') {
        return;
      }
      if (event.target.machineid != this.element.getAttribute('machine-id')) {
        return;
      }

      let isNew = true;
      if (this._mapOfModifications.has(modif.revisionid))
        isNew = false;
      this._mapOfModifications.set(modif.revisionid, modif);

      if (isNew) {
        // First time -> create progress barS

        // Remove from bar
        this.draw();

        for (let i = 0; i < modif.ranges.length; i++) {
          let newRevisionProgress =
            pulseUtility.createElementWithAttribute('x-revisionprogress', {
              'period-context': this.element.getAttribute('period-context'),
              'range': pulseUtility.convertDateRangeForWebService(this._range),
              //was this._range.toString(d => d.toISOString()),
              'revision-id': modif.revisionid,
              'machine-id': event.target.machineid,
              'kind': modif.kind,
              'revision-range': pulseUtility.convertDateRangeForWebService(modif.ranges[i])
            });
          this._content.append(newRevisionProgress);
        }
      }
      if (event.target.pendingModifications == 0) {
        this.draw();

        this._mapOfModifications.delete(modif.revisionid);

        for (let i = 0; i < event.target.ranges.length; i++) {
          if (pulseRange.overlaps(event.target.ranges[i], this._range)) {
            this.switchToContext('Reload');
            return;
          }
        }
      }
      //getModifications
      // else = do nothing (in-progress) -> handled by the revision progress
    }

    // Event bus callbacks

    /**
     * Event bus callback triggered when the machine id changes
     *
     * @param {Object} event
     */
    onMachineIdChange (event) {
      this.element.setAttribute('machine-id', event.target.newMachineId);
    }

    /**
     * Event bus callback triggered when the date/time range changes
     *
     * @param {Object} event
     */
    onDateTimeRangeChange (event) {
      let newRange = event.target.daterange;
      if (newRange.upper == null) { // No empty end
        newRange.upper = Date();
      }
      if ((this._range == undefined) ||
        (!pulseRange.equals(newRange, this._range, (a, b) => (a >= b) && (a <= b)))) {
        this._setRangeAndUpdateRefreshRate(newRange);
        this.element.removeAttribute('range'); // To avoid reset in ValidateParameters
        this.start();
      }
    }

    /**
     * Event bus callback triggered when a reload message is received
     *
     * @param {Object} event
     */
    onReload (event) {
      this.switchToContext('Reload');
    }

    // DOM events

    /**
     * DOM event callback triggered on click
     *
     * @param {Event} event - DOM event
     * @param {pulseRange:Range} range - Range
     */
    onClick (event, range) {
      console.log(`onClick: range=${range.toString(d => d.toISOString())}`);
      let applicableRange = pulseRange.intersects(this._range, range);
      pulseDetailsPopup.clickOnBar(this, this._range, applicableRange, event, 'observationstate');
    }
  }

  pulseComponent.registerElement('x-observationstatebar', ObservationStateBarComponent, ['machine-id', 'height', 'range', 'period-context', 'machine-context']);
})();
