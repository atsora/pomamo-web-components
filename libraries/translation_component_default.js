// Copyright (C) 2009-2023 Lemoine Automation Technologies
// Copyright (C) 2023-2026 Atsora Solutions
//
// SPDX-License-Identifier: Apache-2.0

var ATSORA_LOCALE_COMPONENT_CATALOG = ATSORA_LOCALE_COMPONENT_CATALOG || { default: {}, fr: {}, de: {}, ja: {} };
var ATSORA_LOCALE_CATALOG = ATSORA_LOCALE_CATALOG || { default: {}, fr: {}, de: {}, ja: {} };

var ATSORA_COMPONENT_CATALOG = ATSORA_COMPONENT_CATALOG || {};
var ATSORA_CATALOG = ATSORA_CATALOG || {};

// - Default translation

// App translations - should be completed in app code

ATSORA_LOCALE_CATALOG.default.general = {
  title: 'Atsora Tracking',
  roles: {
    operator: 'Operator',
    manager: 'Manager',
    maintenance: 'Maintenance',
    live: 'Live',
    support: 'Support',
    dev: 'Dev',
    liveadmin: 'Live'
  },
  toolLabels: {
    exp: 'only expired',
    in1h: 'expiring in the next hour',
    in2h: 'expiring in the next 2 hours',
    in4h: 'expiring in the next 4 hours',
    in8h: 'expiring in the next 8 hours',
    in12h: 'expiring in the next 12 hours'
  }
};

/*
 * Components translations
 */
ATSORA_LOCALE_COMPONENT_CATALOG.default = {
  homeBtn: 'Home',
  changebutton: 'Change',
  contactsupport: 'Please contact the support team',
  loadingDots: 'Loading...',
  noDataTooOld: 'N/A',
  missingconfiguration: 'Missing configuration',
  errorColon: 'Error: ',
  errorTitle: 'Error',
  errorWhileSaving: 'Error while saving',
  timeoutError: 'Timeout',
  waitingPath: 'Waiting for path',
  error: {
    emptyRange: 'Empty range',
    emptyPeriod: 'Empty period',
    invalidMachineId: 'Invalid machine-id',
    invalidRange: 'Invalid range',
    missingMachineContext: 'Missing machine context',
    missingMotionContext: 'Missing motion context',
    missingParam: 'Missing param',
    missingRange: 'Missing range',
    missingWhen: 'Missing when',
    noData: 'No data',
    noDataAvailable: 'No data available',
    noFlowDefined: 'No flow is defined. Please contact support',
    noMachineOrGroupToDisplay: 'No machine or group to display',
    selectMachine: 'Please select a machine',
    selectMachineGroup: 'Please select a machine or a group of machines',
  },
  checkconfigupdate: {
    configChanged: 'Configuration on server has changed'
  },
  checkversion: {
    versionChanged: 'Version has changed'
  },
  checkcurrenttime: {
    syncTime: 'Please synchronize date and time'
  },
  checkserveraccess: {
    errorDatabaseAccess: 'Please check database access',
    errorServerAccess: 'Please check server access'
  },
  checkpath: {
    errorServerAccessOrPath: 'Please check server access (or path)',
    skipWebService: 'Skip web service path'
  },
  currentcncvalue: {
    noDataTooOld: 'N/A'
  },
  currenticoncncalarm: {
    iconTooltip: ' ' // Never used because specific alarm tooltip
  },
  currenticonnextstop: {
    iconTooltip: 'next stop'
  },
  currenticonunansweredreason: {
    iconTooltip: 'unanswered machine status'
  },
  currenticonworkinformation: {
    iconTooltip: 'undefined job or operation'
  },
  currenttool: {
    noDataTooOld: 'N/A'
  },
  currentsequence: {
    noDataTooOld: '-', // N/A'
  },
  cyclesinperiod: {
    missing: 'Missing',
    saveSerialNumber: 'Save serial number'
  },
  datetimerange: {
    emptyPeriodError: 'Empty period',
    emptyPeriodMessage: 'Warning! Empty period',
    endAfterMaxError: 'End date/time is after maximum allowed date/time',
    endBeforeMinError: 'End date/time is before minimum allowed date/time',
    endBeforeStartError: 'End date/time is before start date/time',
    endNotValidError: 'End date/time is not valid',
    fromNow: 'From now on, with no end',
    invalidDatesError: 'Please, input valid dates',
    noEnd: 'No end date',
    selectAnd: ' and ',
    selectBetween: 'Select period between ',
    selectFrom: 'Select period from ',
    splitPeriod: 'Split a period',
    selectPeriod: 'Select a period',
    startAfterMaxError: 'Start date/time is after maximum allowed date/time',
    startBeforeMinError: 'Start date/time is before minimum allowed date/time',
    startNotValidError: 'Start date/time is not valid'
  },
  detailedcncvaluesat: {
    true: 'true',
    false: 'false'
  },
  detailedreasonat: {
    seeAllReasons: "Click to see all reasons"
  },
  detailedalarmsat: {
    focused: 'Focused',
    unknown: 'Unknown',
    ignored: 'Ignored'
  },
  detailsViewSubTitles: {
    reason: 'reason',
    machinemode: 'machine mode',
    machinestatetemplate: 'scheduled status',
    observationstate: 'planned state',
    operationcycle: 'cycle',
    productionstate: 'production state',
    shift: 'shift',
    cncvalue: 'cnc value',
    cncalarms: 'cnc alarms',
    workinfo: 'job',
    sequence: 'machining sequence',
    isofile: 'NC program',
    partgoal: 'Nb pieces'
  },
  groupArray: {
    noMachine: 'No machine in selection'
  },
  lastmachinestatus: {
    currentReasonColon: 'Current reason:',
    pastReasonData: 'Past reason details',
    pastTooltip: 'Look or change past reason details',
    tooOld: 'Reason is too old'
  },
  lastmachinestatetemplate: {
    scheduledStatus: 'Scheduled status:'
  },
  lastserialnumber: {
    missing: 'Missing',
    noCycle: 'No Cycle',
    currentserialnumber: 'Serial Number: ',
    pastserialnumber: 'Past data',
    currentTooltip: 'change current serial number',
    pastTooltip: 'past serial number',
    save: 'Save serial number',
    selectPeriod: 'Select a period'
  },
  lastworkinformation: {
    noOperation: ' ',
    pastdata: 'Past data',
    pastTooltip: ''
  },
  lastworkinformationbar: {
    noOperation: 'No operation',
    pastdata: 'Past data',
    pastTooltip: ''
  },
  loginchangepassword: {
    invalidPassword: 'Invalid password',
    newPasswordsMismatch: 'The new passwords should be the same !',
    user: 'User:',
    oldPassword: 'Old password:',
    newPassword: 'New password:',
  },
  loginchangepasswordbutton: {
    changePassword: 'Change password'
  },
  loginconnection: {
    user: 'User: :',
    connectWith: 'Connect with '
  },
  loginpassword: {
    deniedError: 'Invalid user name or password',
    noRoleError: 'No role defined for this login. Please, change configuration',
    user: 'User:',
    password: 'Password:',
    stayConnected: 'Stay connected',
    loginButton: 'Login'
  },
  loginpasswordbutton: {
    login: 'Login',
    label: 'Login with user/password',
    tooltip: 'Login Password'
  },
  machinedisplay: {
    invalidMachineGroup: 'Invalid machine or group'
  },
  machinemodecolorlegend: {
    title: 'Machine mode'
  },
  machinemodecolorlegends: {
    title: 'Machine mode'
  },
  machinemodelegends: {
    title: 'Machine mode'
  },
  machineselection: {
    selectedTitle: 'Selected',
    clearButton: 'Clear',
    dynamicKey: 'DYNAMIC',
    errorMissingUnique: 'Please select one machine',
    errorMissing: 'Please select at least one machine',
    errorMissingGroup: 'Please select at least one group',
    errorMissingMachineInGroup: 'Please select groups including at least one machine',
    groupKey: 'G',
    groupsButton: 'by group',
    machineKey: 'M',
    machinesButton: 'by machine',
    noMachineSelection: 'No machine selection',
    noSelectedMachine: 'No selected machine',
    noSelection: 'No selection',
    previewMachines: 'Preview machines',
    searchDots: 'Search...',
    selectMachine: 'Select a machine',
    selectMachines: 'Select machines',
    selectedGroups: 'Selected groups',
    selectedMachines: 'Selected machines',
    serverUnreachable: 'Server unreachable',
    switchToMachineSelection: 'Switch to machine selection'
  },
  message: {
    reload: 'Reload'
  },
  machinetab: {
    previousMachine: 'Previous machine',
    nextMachine: 'Next machine',
    serverUnreachable: 'Server unreachable'
  },
  machinetabnav: {
    previousMachine: 'Previous machine',
    nextMachine: 'Next machine'
  },
  milestonesadd: {
    addButton: 'ADD',
    shortDescriptionColon: 'Short description: ',
    whenColon: 'When: '
  },
  milestonesmanager: {
    add: 'Add milestone',
    day: 'Day',
    description: 'Description',
    errorRemove: 'Error in removing an item',
    machine: 'Machine'
  },
  oeegauge: {
    oee: 'OEE',
    ooe: 'OOE',
    teep: 'TEEP'
  },
  performancetarget: {
    target: 'Target'
  },
  periodmanager: {
    today: 'Today'
  },
  periodtoolbar: {
    dialogTitle: 'Setting date/time range',
    dayBtn: 'day',
    shiftBtn: 'shift',
    weekBtn: 'week',
    monthBtn: 'month',
    quarterBtn: 'quarter',
    semesterBtn: 'semester',
    yearBtn: 'year',
    emptyPeriodError: 'Empty period',
    endAfterMaxError: 'End date/time is after maximum allowed date/time',
    endBeforeMinError: 'End date/time is before minimum allowed date/time',
    endBeforeStartError: 'End date/time is before start date/time',
    endNotValidError: 'End date/time is not valid',
    startAfterMaxError: 'Start date/time is after maximum allowed date/time',
    startBeforeMinError: 'Start date/time is before minimum allowed date/time',
    startNotValidError: 'Start date/time is not valid'
  },
  production: {
    actual: 'Actual',
    target: 'Target',
    preposition: 'at'
  },
  productionshiftgoal: {
    productionshiftgoal: 'Production shift goal'
  },
  productionstatelegend: {
    title: 'Production state'
  },
  productionstatelegends: {
    title: 'Production state'
  },
  productiontrackergraph: {
    parts: 'parts'
  },
  productiontrackertable: {
    actual: 'actual',
    capacity: 'capacity',
    cumulative: 'cumulative',
    hourly: 'hourly',
    partsToMachine: 'parts to machine',
    reserveCapacity: 'reserve capacity',
    summary: 'summary',
    target: 'target',

  },
  productionmachiningstatus: {
    outOfShift: 'Out of shift',
    shift: 'Shift',
    notavailable: 'Not Available'
  },
  progressbar: {
    processingTitle: 'Processing...'
  },
  reasongroups: {
    title: 'Reason',
    textidleDefaultValue: 'Idle . short stop . Stop',
    idleTime: 'Idle time'
  },
  reasonslotlist: {
    idle: 'Idle',
    motion: 'Motion',
    allPeriodsClassified: 'All periods are classified',
    noPeriod: 'No selectable period on the specified range',
    sectionTimeRangeTitle: 'Select a time range',
    sectionPeriodTitle: 'Select one or more idle periods',
    sectionReasonTitle: 'Apply a reason on the selected period(s)',
    optionIdentified: 'Show identified idle periods',
    optionRunning: 'Show running periods',
  },
  unansweredreasonnumber: {
    dataToClassified: 'stop to be classified',
    dataToClassifiedPlural: 'stops to be classified',
    pastReasonData: 'Past reason details',
    pastTooltip: 'Look or change past reason details',
  },
  unansweredreasonslotlist: {
    idle: 'Idle',
    motion: 'Motion',
    noPeriod: 'No selectable period on the specified range',
    allReasons: 'All reasons',
    defineReason: 'Set reason',
    sectionTimeRangeTitle: 'Select a time range',
    sectionPeriodTitle: 'Select one or more idle periods',
    sectionReasonTitle: 'Apply a reason on the selected period(s)',
    optionIdentified: 'Show identified idle periods',
    optionRunning: 'Show running periods',
    advanced: 'Advanced',
    seeAllReasons: 'See all reasons',
  },
  classifiedreasonslotlist: {
    idle: 'Idle',
    motion: 'Motion',
    noPeriod: 'No selectable period on the specified range',
    allPeriodsClassified: 'All stop periods are classified',
    defineReason: 'Set reason',
    advanced: 'Advanced',
    seeUnansweredOnly: 'Unanswered only',
  },
  reportdatetime: {
    typeExplicit: 'From... to...',
    typeSince: 'Since...',
    typePast: 'Past',
    typeCurrent: 'Current',
    unitHours: 'hour(s)',
    unitShifts: 'shift(s)',
    unitDays: 'day(s)',
    unitWeeks: 'week(s)',
    unitMonths: 'month(s)',
    unitQuarters: 'quarter(s)',
    unitYears: 'year(s)',
    current1Hour: '1 hour',
    current1Shift: '1 shift',
    currentToday: 'today',
    currentTodayYesterday: 'today + yesterday',
    current1Week: '1 week',
    current2Weeks: '2 weeks',
    current1Month: '1 month',
    current1Quarter: '1 quarter',
    current1Year: '1 year',
    invalidGroupDisplayForm: 'Invalid groupDisplayForm',
    invalidGroupName: 'Invalid groupName',
    invalidDataType: 'Invalid dataType',
  },
  runninglegends: {
    title: 'Activity state',
    textidle: 'Idle . short stop . Stop',
    textrunning: 'Running'
  },
  savemachinestatetemplate: {
    changeMachineStateButton: 'Change machine state',
    changeMachineStateTitle: 'Change machine state',
    switch: 'Switch to '
  },
  savereason: {
    applicableReasons: 'Applicable reasons',
    apply: 'Apply',
    applyWithComment: 'Apply with comment',
    comment: 'comment',
    currentReasonColon: 'Current reason:  ',
    errorNoDetails: 'Please add a comment',
    machineColon: 'Machine: ',
    modesColon: 'Modes: ',
    multiple: 'multiple',
    noPeriod: 'No period',
    noSelectedPeriod: 'No period is selected',
    nSelectedPeriods: 'selected periods',
    periodColon: 'Period: ',
    periods: 'periods',
    reasonColon: 'Reason: ',
    reasonDetailsTitle: 'Reason details',
    resetReasonButton: 'Back to default',
    saveReasonTitle: 'Set reason',
    selectedPeriodsColon: 'Selected period(s): ',
    split: 'Split',
    withComment: 'with comment'
  },
  savescrapreason: {
    submitbutton: 'Submit',
    detailsbutton: 'With details',
    machineColon: 'Machine: ',
    reasonColon: 'Reason: ',
    scrapreasons: 'scrap classification',
    reasonDetailsTitle: 'Reason details',
    errorNoDetails: 'Please add a comment',
    validparts: 'Valid parts',
    noreason: 'No scrap reason is configured for this machine'
  },
  scrapclassification: {
    title: 'Declare scrap',
    partcount: 'Part count: ',
    scrapcount: 'Scrap count: ',
    unproducedcount: 'Unproduced count: ',
    setupcount: 'Set-up parts: ',
    noOperation: 'No operation',
  },
  scrapstatus: {
    shiftscrap: 'Shift scrap',
    dayscrap: 'Day scrap',
    scrapDeclaration: 'Scrap Declaration'
  },
  saveserialnumber: {
    serialNumberPlaceholder: 'Serial number...'
  },
  sequencebar: {
    'sequence': 'Sequence '
  },
  setupmachine: {
    noOperation: 'No operation',
    setupsince: 'setup since: '
  },
  stopclassification: {
    title: 'Stops',
    options: 'Advanced Options',
    reasonDetailsTitle: 'Reason details',
  },
  reasoncommentdialog: {
    machineColon: 'Machine: ',
    periodColon: 'Period: ',
    reasonColon: 'Reason: ',
  },
  taskslist: {
    Late: 'Late',
    lateTextAfter: 'ago',
    lateTextBefore: '',
    Todo: 'To do',
    todoTextAfter: 'left',
    todoTextBefore: '',
    Upcoming: 'Upcoming',
    upcomingTextAfter: '',
    upcomingTextBefore: 'in',
    type: {
      ITaskTemplateMaintenance: 'Maintenance',
      ITaskTemplateQuality: 'Quality',
      ITaskTemplateDocAck: 'Documentation',
      ITaskTemplateShiftChangeAck: 'Shift start',
      ITaskTemplateShiftChangeMessage: 'Shift end'
    }
  },
  task: {
    Late: 'Late',
    Todo: 'To do',
    Upcoming: 'Upcoming',
  },
  toollifemachine: {
    noOperation: 'No operation'
  },
  tr: {
    invalidKey: 'Invalid key',
  },
  saveworkinfo: {
    WorkInfoTitle: 'Work information'
  },
  rotationprogress: {
    page: 'Page'
  },
  partproductionstatuspie: {
    noProductionInformation: 'No production information for this machine / group'
  },
  validatetoken: {
    noRoleDefined: 'No role defined for this login. Please, change configuration.'
  },
  workexplorer: {
    checkLimits: 'Check limits',
    fillMandatoryField: 'Fill mandatory field !',
    reload: 'Reload',
    saveNew: 'Save New'
  },
  workinfoslotlist: {
    noOperation: 'No Operation',
    missingOperation: 'Missing Operation',
    missing: 'Missing',
    headerTimeRange: '1. Time range',
    headerWorkInformations: '2. Work informations periods'
  },
  workselection: {
    searchPlaceholder: 'Search...'
  }
};

// - fr translation

ATSORA_LOCALE_CATALOG.fr.general = {
  title: 'Atsora Tracking',
  roles: {
    operator: 'Opérateur',
    manager: 'Manager',
    maintenance: 'Maintenance',
    live: 'Live',
    support: 'Support',
    dev: 'Dev',
    liveadmin: 'Live'
  },
  toolLabels: {
    exp: 'seulement expirés',
    in1h: "expirés dans l'heure",
    in2h: 'expirés les 2 prochaines heures',
    in4h: 'expirés les 4 prochaines heures',
    in8h: 'expirés les 8 prochaines heures',
    in12h: 'expirés les 12 prochaines heures'
  }
};

/*
 * Components translations
 */
ATSORA_LOCALE_COMPONENT_CATALOG.fr = {
  changebutton: 'Changer',
  contactsupport: "Prière de consulter l'équipe support",
  loadingDots: 'En chargement...',
  noDataTooOld: 'N/D',
  missingconfiguration: 'Configuration manquante',
  errorColon: 'Erreur : ',
  errorTitle: 'Erreur',
  errorWhileSaving: "Erreur lors de l'enregistrement",
  timeoutError: 'Délai dépassé',
  waitingPath: 'En attente du chemin',
  homeBtn: 'accueil',
  error: {
    emptyRange: 'Plage vide',
    emptyPeriod: 'Période vide',
    invalidMachineId: 'machine-id invalide',
    invalidRange: 'Plage invalide',
    missingMachineContext: 'Attribut machine-context manquant',
    missingMotionContext: 'Attribut motion-context manquant',
    missingParam: 'Attribut param manquant',
    missingRange: 'Période manquante',
    missingWhen: 'Attribut when manquant',
    selectMachine: 'Prière de sélectionner une machine',
    selectMachineGroup: 'Prière de sélectionner une machine ou un groupe de machines',
    noData: 'Pas de données',
    noDataAvailable: 'Aucune donnée disponible',
    noFlowDefined: "Aucun flux n'est défini. Prière de contacter le support",
    noMachineOrGroupToDisplay: 'Pas de machine ou de groupe de machines à afficher'
  },
  checkconfigupdate: {
    configChanged: 'La configuration du serveur a changé'
  },
  checkversion: {
    versionChanged: 'La version a changé'
  },
  checkcurrenttime: {
    syncTime: "Prière de synchroniser la date et l'heure"
  },
  checkpath: {
    errorServerAccessOrPath: "Prière de vérifier l'accès au serveur (ou le chemin)",
    skipWebService: 'Ignorer le chemin du service web'
  },
  checkserveraccess: {
    errorDatabaseAccess: "Prière de vérifier l'accès à la base de données",
    errorServerAccess: "Prière de vérifier l'accès au serveur"
  },
  currentcncvalue: {
    noDataTooOld: 'N/D'
  },
  currenticoncncalarm: {
    iconTooltip: ' ' // Never used because specific alarm tooltip
  },
  currenticonnextstop: {
    iconTooltip: 'prochain arrêt'
  },
  currenticonunansweredreason: {
    iconTooltip: 'état machine non renseigné'
  },
  currenticonworkinformation: {
    iconTooltip: 'ordre de fabrication non défini'
  },
  currenttool: {
    noDataTooOld: 'N/D'
  },
  currentsequence: {
    noDataTooOld: '-', // N/A'
  },
  cyclesinperiod: {
    missing: 'Manquant',
    saveSerialNumber: 'Enregistrer le numéro de série'
  },
  datetimerange: {
    emptyPeriodError: 'Période vide',
    emptyPeriodMessage: "Attention! La période sélectionnée est vide",
    endAfterMaxError: 'La date de fin est postérieure à la date maximum autorisée',
    endBeforeMinError: 'La date de fin est antérieure à la date minimum autorisée',
    endBeforeStartError: 'La date de fin est antérieure à la date de début',
    endNotValidError: 'La date de fin n’est pas valide',
    fromNow: 'À partir de maintenant, sans fin',
    invalidDatesError: 'Les dates ne sont pas valides',
    noEnd: 'Pas de date de fin',
    selectAnd: ' et ',
    selectBetween: 'Sélectionner la période entre ',
    selectFrom: 'Sélectionner la période après ',
    splitPeriod: 'Couper une période',
    selectPeriod: 'Sélectionner une période',
    startAfterMaxError: 'La date de début est postérieure à la date maximum autorisée',
    startBeforeMinError: 'La date de début est antérieure à la date minimum autorisée',
    startNotValidError: 'La date de début n’est pas valide'
  },
  detailedcncvaluesat: {
    true: 'vrai',
    false: 'faux'
  },
  detailedreasonat: {
    seeAllReasons: "Cliquer pour voir toutes les raisons"
  },
  detailedalarmsat: {
    focused: 'Critiques',
    unknown: 'Inconnues',
    ignored: 'Ignorées'
  },
  detailsViewSubTitles: {
    reason: "raison",
    machinemode: "mode d'exécution",
    machinestatetemplate: "calendrier de planification",
    observationstate: 'état planifié',
    operationcycle: 'cycle',
    productionstate: 'état de production',
    shift: 'équipe',
    cncvalue: 'donnée cnc',
    cncalarms: 'alarmes cnc',
    workinfo: 'info de fabrication',
    sequence: "séquence d'usinage",
    isofile: "programme d'usinage",
    partgoal: 'nb pièces / objectif'
  },
  groupArray: {
    noMachine: 'Aucune machine dans la sélection'
  },
  lastmachinestatus: {
    currentReasonColon: 'Raison courante :',
    pastReasonData: "Raisons passées",
    pastTooltip: 'Consulter ou changer une raison passée',
    tooOld: 'La raison est trop ancienne'
  },
  lastmachinestatetemplate: {
    scheduledStatus: 'État planifié : '
  },
  lastserialnumber: {
    missing: 'Manquant',
    noCycle: 'Pas de cycle',
    currentserialnumber: 'Numéro de série : ',
    pastserialnumber: 'Données passées',
    currentTooltip: "Changer le numéro de série courant",
    pastTooltip: 'numéros de série passés',
    save: 'Sauver le numéro de série',
    selectPeriod: 'Sélectionner une période'
  },
  lastworkinformation: {
    noOperation: ' ',
    pastdata: 'Données passées',
    pastTooltip: ''
  },
  lastworkinformationbar: {
    noOperation: "Pas d'opération",
    pastdata: 'Données passées',
    pastTooltip: ''
  },
  loginchangepassword: {
    invalidPassword: 'Mot de passe invalide',
    newPasswordsMismatch: 'Les nouveaux mots de passe doivent être identiques !',
    user: 'Utilisateur :',
    oldPassword: 'Ancien mot de passe :',
    newPassword: 'Nouveau mot de passe :',
  },
  loginchangepasswordbutton: {
    changePassword: 'Changer le mot de passe'
  },
  loginconnection: {
    user: 'Utilisateur :',
    connectWith: 'Connecter avec '
  },
  loginpassword: {
      deniedError: 'Utilisateur ou mot de passe invalide',
      noRoleError: 'Aucun role defini pour ce login. Merci de verifier la configuration',
    user: 'Utilisateur :',
    password: 'Mot de passe :',
    stayConnected: 'Rester connecté',
    loginButton: 'Se connecter'
  },
  loginpasswordbutton: {
    login: 'Se connecter',
    label: 'Connexion utilisateur',
    tooltip: 'Connexion utilisateur'
  },
  machinedisplay: {
    invalidMachineGroup: 'Machine ou groupe invalide'
  },
  machinemodecolorlegend: {
    title: 'Mode machine'
  },
  machinemodecolorlegends: {
    title: 'Mode machine'
  },
  machinemodelegends: {
    title: 'Mode machine'
  },
  machineselection: {
    selectedTitle: 'Sélectionnées',
    clearButton: 'Réinitialiser',
    dynamicKey: 'DYNAMIQUE',
    errorMissingUnique: 'Prière de sélectionner une machine',
    errorMissing: 'Prière de sélectionner au-moins une machine',
    errorMissingGroup: 'Prière de sélectionner au-moins un groupe',
    errorMissingMachineInGroup: 'Prière de sélectionner des groupes qui incluent au-moins une machine',
    groupKey: 'G',
    groupsButton: 'par groupe',
    machineKey: 'M',
    machinesButton: 'par machine',
    noMachineSelection: 'Pas de sélection de machine',
    noSelectedMachine: 'Pas de machine sélectionnée',
    noSelection: 'Pas de sélection',
    previewMachines: 'Aperçu des machines',
    searchDots: 'Rechercher...',
    selectMachine: 'Sélectionner une machine',
    selectMachines: 'Sélectionner des machines',
    selectedGroups: 'Groupes sélectionnés',
    selectedMachines: 'Machines sélectionnées',
    serverUnreachable: 'Serveur injoignable',
    switchToMachineSelection: 'Passer à la sélection de machines'
  },
  message: {
    reload: 'Recharger'
  },
  machinetab: {
    previousMachine: 'Machine précédente',
    nextMachine: 'Machine suivante',
    serverUnreachable: 'Serveur inaccessible'
  },
  machinetabnav: {
    previousMachine: 'Machine précédente',
    nextMachine: 'Machine suivante'
  },
  milestonesadd: {
    addButton: 'AJOUTER',
    shortDescriptionColon: 'Courte description : ',
    whenColon: 'Quand : '
  },
  milestonesmanager: {
    add: 'Ajouter un jalon',
    day: 'Jour',
    description: 'Description',
    errorRemove: 'Erreur en enlevant un jalon',
    machine: 'Machine'
  },
  oeegauge: {
    oee: 'TRS',
    ooe: 'TRG',
    teep: 'TRE'
  },
  performancetarget: {
    target: 'Objectif'
  },
  periodmanager: {
    today: 'Aujourd\'hui'
  },
  periodtoolbar: {
    dayBtn: 'journée',
    shiftBtn: 'équipe',
    weekBtn: 'semaine',
    monthBtn: 'mois',
    quarterBtn: 'trimestre',
    semesterBtn: 'semestre',
    yearBtn: 'année',
    dialogTitle: "Entrer l'intervalle de temps",
    emptyPeriodError: 'Période vide',
    endAfterMaxError: 'La date de fin est postérieure à la date maximum autorisée',
    endBeforeMinError: 'La date de fin est antérieure à la date minimum autorisée',
    endBeforeStartError: 'La date de fin est antérieure à la date de début',
    endNotValidError: 'La date de fin n’est pas valide',
    startAfterMaxError: 'La date de début est postérieure à la date maximum autorisée',
    startBeforeMinError: 'La date de début est antérieure à la date minimum autorisée',
    startNotValidError: 'La date de début n’est pas valide'
  },
  production: {
    actual: 'Production',
    target: 'Objectif',
    preposition: 'à'
  },
  productionshiftgoal: {
    productionshiftgoal: 'Objectif fin d\'équipe'
  },
  productionstatelegend: {
    title: 'État de production'
  },
  productionstatelegends: {
    title: 'État de production'
  },
  productiontrackergraph: {
    parts: 'pièces'
  },
  productiontrackertable: {
    actual: 'courant',
    capacity: 'capacité',
    cumulative: 'cumulatif',
    hourly: 'par heure',
    partsToMachine: 'pièces à usiner',
    reserveCapacity: 'capacité de réserve',
    summary: 'résumé',
    target: 'objectif',
  },
  productionmachiningstatus: {
    outOfShift: 'Hors équipe',
    shift: 'Équipe',
    notavailable: 'Non disponible'
  },
  progressbar: {
    processingTitle: 'En cours de traitement....'
  },
  reasongroups: {
    title: "Raison",
    textidleDefaultValue: 'Arrêtée',
    idleTime: "Temps d'inactivité"
  },
  reasonslotlist: {
    idle: 'Arrêtée',
    motion: 'En mouvement',
    allPeriodsClassified: 'Toutes les périodes sont classifiées',
    noPeriod: 'Pas de période possible sur la place spécifiée',
    sectionTimeRangeTitle: 'Selectionner une période de temps',
    sectionPeriodTitle: 'Selectionner une ou plusieurs périodes',
    sectionReasonTitle: 'Classifier la/les période(s) sélectionnée(s)',
    optionIdentified: 'Montrer les périodes classifiées',
    optionRunning: 'Montrer les périodes actives',
  },
  unansweredreasonnumber: {
    dataToClassified: 'arrêt à classifier',
    dataToClassifiedPlural: 'arrêts à classifier',
    pastReasonData: "Raisons passées",
    pastTooltip: "Consulter ou changer une raison passée",
  },
  unansweredreasonslotlist: {
    idle: 'Arrêtée',
    motion: 'En mouvement',
    noPeriod: 'Pas de période possible sur la place spécifiée',
    allReasons: 'Toutes les raisons',
    defineReason: 'Définir la raison',
    sectionTimeRangeTitle: 'Selectionner une période de temps',
    sectionPeriodTitle: 'Selectionner une ou plusieurs périodes',
    sectionReasonTitle: 'Classifier la/les période(s) sélectionnée(s)',
    optionIdentified: 'Montrer les périodes classifiées',
    optionRunning: 'Montrer les périodes actives',
    advanced: 'Gestion avancée',
    seeAllReasons: 'Voir toutes les raisons',
    seeUnansweredOnly: 'Non classifiées uniquement',
  },
  classifiedreasonslotlist: {
    idle: 'Arrêtée',
    motion: 'En mouvement',
    noPeriod: 'Pas de période possible sur la place spécifiée',
    allPeriodsClassified: 'Toutes les périodes sont classifiées',
    defineReason: 'Définir la raison',
    advanced: 'Gestion avancée',
    seeUnansweredOnly: 'Non classifiées uniquement',
    seeAllReasons: 'Voir toutes les raisons',
  },
  reportdatetime: {
    typeExplicit: "De... à...",
    typeSince: 'Depuis...',
    typePast: 'Passé',
    typeCurrent: 'En cours',
    unitHours: 'heure(s)',
    unitShifts: 'équipe(s)',
    unitDays: 'jour(s)',
    unitWeeks: 'semaine(s)',
    unitMonths: 'mois',
    unitQuarters: 'trimestre(s)',
    unitYears: 'année(s)',
    current1Hour: '1 heure',
    current1Shift: '1 équipe',
    currentToday: "aujourd'hui",
    currentTodayYesterday: "aujourd'hui + hier",
    current1Week: '1 semaine',
    current2Weeks: '2 semaines',
    current1Month: '1 mois',
    current1Quarter: '1 trimestre',
    current1Year: '1 an',
    invalidGroupDisplayForm: 'Attribut groupDisplayForm invalide',
    invalidGroupName: 'Nom de groupe invalide',
    invalidDataType: 'Type de donnée invalide',
  },
  runninglegends: {
    title: "État d'activité",
    textidle: 'Arrêtée',
    textrunning: 'Active'
  },
  savemachinestatetemplate: {
    changeMachineStateButton: "Changer les états planifiés",
    changeMachineStateTitle: "Changer les états planifiés",
    switch: "Passer à un autre état planifié"
  },
  savereason: {
    applicableReasons: 'Raisons possibles',
    apply: 'Sélectionner',
    applyWithComment: 'Sélectionner avec commentaire',
    comment: 'commentaire',
    currentReasonColon: 'Raison courante : ',
    errorNoDetails: "Prière d'ajouter un commentaire",
    machineColon: 'Machine : ',
    modesColon: 'Modes : ',
    multiple: 'multiple',
    noPeriod: 'Pas de période',
    nSelectedPeriods: 'périodes sélectionnées',
    noSelectedPeriod: 'Pas de périodes sélectionnées',
    periodColon: 'Période : ',
    periods: 'périodes',
    reasonColon: 'Raison : ',
    reasonDetailsTitle: 'Détails des raisons',
    resetReasonButton: 'Réinitialiser',
    saveReasonTitle: 'Renseigner une raison',
    selectedPeriodsColon: 'Période(s) sélectionnée(s) : ',
    split: 'Couper',
    withComment: 'avec commentaire'
  },
  savescrapreason: {
    submitbutton: 'Valider',
    detailsbutton: 'Avec commentaires',
    machineColon: 'Machine: ',
    reasonColon: 'Raison: ',
    scrapreasons: 'Classification des rebuts',
    reasonDetailsTitle: 'Détails de la raison',
    errorNoDetails: 'Veuillez ajouter un commentaire',
    validparts: 'Pièces valides',
    noreason: 'Aucune raison de rebut n\'est configurée pour cette machine'
  },
  scrapclassification: {
    title: 'Declarer un rebut',
    partcount: 'Nombre de pièces : ',
    scrapcount: 'Nombre de rebuts : ',
    unproducedcount: 'Pièces non-produites : ',
    setupcount: 'Pièces de réglage : ',
    noOperation: "Pas d'opération",
  },
  scrapstatus: {
    shiftscrap: 'Rebuts d\'équipe',
    dayscrap: 'Rebuts du jour',
    scrapDeclaration: 'Déclarer rebuts'
  },
  saveserialnumber: {
    serialNumberPlaceholder: 'Numéro de série...'
  },
  sequencebar: {
    sequence: 'Séquence '
  },
  setupmachine: {
    noOperation: "Pas d'opération",
    setupsince: "En réglage depuis :"
  },
  stopclassification: {
    title: 'Arrêts',
    options: 'Options Avancées',
    reasonDetailsTitle: 'Détails des raisons',
  },
  reasoncommentdialog: {
    machineColon: 'Machine : ',
    periodColon: 'Période : ',
    reasonColon: 'Raison : ',
  },
  taskslist: {
    Late: 'En retard',
    lateTextAfter: '',
    lateTextBefore: 'il y a',
    Todo: 'A faire',
    todoTextAfter: '',
    todoTextBefore: 'encore',
    Upcoming: 'À venir',
    upcomingTextAfter: '',
    upcomingTextBefore: 'dans',
    type: {
      ITaskTemplateMaintenance: 'Maintenance',
      ITaskTemplateQuality: 'Qualité',
      ITaskTemplateDocAck: 'Documentation',
      ITaskTemplateShiftChangeAck: 'Début de poste',
      ITaskTemplateShiftChangeMessage: 'Fin de poste'
    }
  },
  task: {
    Late: 'En retard',
    Todo: 'A faire',
    Upcoming: 'À venir',
  },
  toollifemachine: {
    noOperation: "Pas d'opération"
  },
  tr: {
    invalidKey: "Clé invalide",
  },
  saveworkinfo: {
    WorkInfoTitle: 'Ordre de fabrication / Opération'
  },
  rotationprogress: {
    page: 'Page'
  },
  partproductionstatuspie: {
    noProductionInformation: "Pas d'information de production pour cette machine / ce groupe"
  },
  validatetoken: {
    noRoleDefined: "Aucun rôle défini pour cet identifiant. Prière de modifier la configuration."
  },
  workexplorer: {
    checkLimits: 'Vérifiez les limites',
    fillMandatoryField: 'Prière de remplir le champ obligatoire !',
    reload: 'Recharger',
    saveNew: 'Enregistrer nouveau'
  },
  workinfoslotlist: {
    noOperation: "Pas d'opération",
    missingOperation: 'Opération manquante',
    missing: 'Manquant',
    headerTimeRange: '1. Plage horaire',
    headerWorkInformations: "2. Périodes d'informations de travail"
  },
  workselection: {
    searchPlaceholder: 'Rechercher…'
  }
};

// - de translation

ATSORA_LOCALE_CATALOG.de.general = {
  title: 'Atsora Tracking',
  roles: {
    operator: 'Bediener',
    manager: 'Manager',
    maintenance: 'Instandhaltung',
    live: 'Live',
    support: 'Support',
    dev: 'Dev',
    liveadmin: 'Live'
  },
  toolLabels: {
    exp: 'nur abgelaufene',
    in1h: 'in der nächsten Stunde ablaufend',
    in2h: 'in den nächsten 2 Stunden ablaufend',
    in4h: 'in den nächsten 4 Stunden ablaufend',
    in8h: 'in den nächsten 8 Stunden ablaufend',
    in12h: 'in den nächsten 12 Stunden ablaufend'
  }
};

/*
 * Components translations
 */
ATSORA_LOCALE_COMPONENT_CATALOG.de = {
  homeBtn: 'Startseite',
  changebutton: 'Ändern',
  contactsupport: 'Bitte wenden Sie sich an den Support',
  loadingDots: 'Laden...',
  noDataTooOld: 'k. A.',
  missingconfiguration: 'Konfiguration fehlt',
  errorColon: 'Fehler: ',
  errorTitle: 'Fehler',
  errorWhileSaving: 'Fehler beim Speichern',
  timeoutError: 'Zeitüberschreitung',
  waitingPath: 'Warte auf Pfad',
  error: {
    emptyRange: 'Leerer Bereich',
    emptyPeriod: 'Leerer Zeitraum',
    invalidMachineId: 'Ungültige Maschinen-ID',
    invalidRange: 'Ungültiger Bereich',
    missingMachineContext: 'Attribut machine-context fehlt',
    missingMotionContext: 'Attribut motion-context fehlt',
    missingParam: 'Parameter fehlt',
    missingRange: 'Zeitraum fehlt',
    missingWhen: 'Attribut when fehlt',
    noData: 'Keine Daten',
    noDataAvailable: 'Keine Daten verfügbar',
    noFlowDefined: 'Es ist kein Ablauf definiert. Bitte den Support kontaktieren',
    noMachineOrGroupToDisplay: 'Keine Maschine oder Gruppe anzuzeigen',
    selectMachine: 'Bitte eine Maschine auswählen',
    selectMachineGroup: 'Bitte eine Maschine oder eine Maschinengruppe auswählen',
  },
  checkconfigupdate: {
    configChanged: 'Die Konfiguration auf dem Server hat sich geändert'
  },
  checkversion: {
    versionChanged: 'Die Version hat sich geändert'
  },
  checkcurrenttime: {
    syncTime: 'Bitte Datum und Uhrzeit synchronisieren'
  },
  checkserveraccess: {
    errorDatabaseAccess: 'Bitte Datenbankzugriff prüfen',
    errorServerAccess: 'Bitte Serverzugriff prüfen'
  },
  checkpath: {
    errorServerAccessOrPath: 'Bitte Serverzugriff (oder Pfad) prüfen',
    skipWebService: 'Web-Service-Pfad überspringen'
  },
  currentcncvalue: {
    noDataTooOld: 'N/V'
  },
  currenticoncncalarm: {
    iconTooltip: ' ' // Never used because specific alarm tooltip
  },
  currenticonnextstop: {
    iconTooltip: 'nächster Stopp'
  },
  currenticonunansweredreason: {
    iconTooltip: 'Maschinenstatus nicht klassifiziert'
  },
  currenticonworkinformation: {
    iconTooltip: 'Fertigungsauftrag nicht definiert'
  },
  currenttool: {
    noDataTooOld: 'N/V'
  },
  currentsequence: {
    noDataTooOld: '-', // N/A
  },
  cyclesinperiod: {
    missing: 'Fehlend',
    saveSerialNumber: 'Seriennummer speichern'
  },
  datetimerange: {
    emptyPeriodError: 'Leerer Zeitraum',
    emptyPeriodMessage: 'Warnung! Leerer Zeitraum',
    endAfterMaxError: 'Enddatum/-uhrzeit liegt nach dem maximal zulässigen Datum/Uhrzeit',
    endBeforeMinError: 'Enddatum/-uhrzeit liegt vor dem minimal zulässigen Datum/Uhrzeit',
    endBeforeStartError: 'Enddatum/-uhrzeit liegt vor dem Startdatum/-uhrzeit',
    endNotValidError: 'Enddatum/-uhrzeit ist ungültig',
    fromNow: 'Ab jetzt, ohne Ende',
    invalidDatesError: 'Bitte gültige Datumsangaben eingeben',
    noEnd: 'Kein Enddatum',
    selectAnd: ' und ',
    selectBetween: 'Zeitraum auswählen zwischen ',
    selectFrom: 'Zeitraum auswählen ab ',
    splitPeriod: 'Zeitraum aufteilen',
    selectPeriod: 'Zeitraum auswählen',
    startAfterMaxError: 'Startdatum/-uhrzeit liegt nach dem maximal zulässigen Datum/Uhrzeit',
    startBeforeMinError: 'Startdatum/-uhrzeit liegt vor dem minimal zulässigen Datum/Uhrzeit',
    startNotValidError: 'Startdatum/-uhrzeit ist ungültig'
  },
  detailedcncvaluesat: {
    true: 'wahr',
    false: 'falsch'
  },
  detailedreasonat: {
    seeAllReasons: 'Klicken, um alle Gründe anzuzeigen'
  },
  detailedalarmsat: {
    focused: 'Kritisch',
    unknown: 'Unbekannt',
    ignored: 'Ignoriert'
  },
  detailsViewSubTitles: {
    reason: 'Grund',
    machinemode: 'Maschinenmodus',
    machinestatetemplate: 'Planungsstatus',
    observationstate: 'Geplanter Zustand',
    operationcycle: 'Zyklus',
    productionstate: 'Produktionsstatus',
    shift: 'Schicht',
    cncvalue: 'CNC-Wert',
    cncalarms: 'CNC-Alarme',
    workinfo: 'Fertigungsauftrag',
    sequence: 'Bearbeitungssequenz',
    isofile: 'NC-Programm',
    partgoal: 'Anz. Teile / Ziel'
  },
  groupArray: {
    noMachine: 'Keine Maschine in der Auswahl'
  },
  lastmachinestatus: {
    currentReasonColon: 'Aktueller Grund:',
    pastReasonData: 'Vergangene Gründe',
    pastTooltip: 'Vergangene Gründe einsehen oder ändern',
    tooOld: 'Grund ist zu alt'
  },
  lastmachinestatetemplate: {
    scheduledStatus: 'Planungsstatus: '
  },
  lastserialnumber: {
    missing: 'Fehlt',
    noCycle: 'Kein Zyklus',
    currentserialnumber: 'Seriennummer: ',
    pastserialnumber: 'Vergangene Daten',
    currentTooltip: 'Aktuelle Seriennummer ändern',
    pastTooltip: 'Vergangene Seriennummern',
    save: 'Seriennummer speichern',
    selectPeriod: 'Zeitraum auswählen'
  },
  lastworkinformation: {
    noOperation: ' ',
    pastdata: 'Vergangene Daten',
    pastTooltip: ''
  },
  lastworkinformationbar: {
    noOperation: 'Kein Vorgang',
    pastdata: 'Vergangene Daten',
    pastTooltip: ''
  },
  loginchangepassword: {
    invalidPassword: 'Ungültiges Passwort',
    newPasswordsMismatch: 'Die neuen Passwörter müssen übereinstimmen !',
    user: 'Benutzer:',
    oldPassword: 'Altes Passwort:',
    newPassword: 'Neues Passwort:',
  },
  loginchangepasswordbutton: {
    changePassword: 'Passwort ändern'
  },
  loginconnection: {
    user: 'Benutzer:',
    connectWith: 'Verbinden mit '
  },
  loginpassword: {
    deniedError: 'Ungültiger Benutzername oder Passwort',
    noRoleError: 'Keine Rolle für diesen Benutzer definiert. Bitte Konfiguration anpassen',
    user: 'Benutzer:',
    password: 'Passwort:',
    stayConnected: 'Angemeldet bleiben',
    loginButton: 'Anmelden'
  },
  loginpasswordbutton: {
    login: 'Anmelden',
    label: 'Mit Benutzername/Passwort anmelden',
    tooltip: 'Passwort-Anmeldung'
  },
  machinedisplay: {
    invalidMachineGroup: 'Ungültige Maschine oder Gruppe'
  },
  machinemodecolorlegend: {
    title: 'Maschinenmodus'
  },
  machinemodecolorlegends: {
    title: 'Maschinenmodus'
  },
  machinemodelegends: {
    title: 'Maschinenmodus'
  },
  machineselection: {
    selectedTitle: 'Ausgewählt',
    clearButton: 'Zurücksetzen',
    dynamicKey: 'DYNAMISCH',
    errorMissingUnique: 'Bitte eine Maschine auswählen',
    errorMissing: 'Bitte mindestens eine Maschine auswählen',
    errorMissingGroup: 'Bitte mindestens eine Gruppe auswählen',
    errorMissingMachineInGroup: 'Bitte Gruppen auswählen, die mindestens eine Maschine enthalten',
    groupKey: 'G',
    groupsButton: 'nach Gruppe',
    machineKey: 'M',
    machinesButton: 'nach Maschine',
    noMachineSelection: 'Keine Maschinenauswahl',
    noSelectedMachine: 'Keine Maschine ausgewählt',
    noSelection: 'Keine Auswahl',
    previewMachines: 'Maschinenvorschau',
    searchDots: 'Suchen...',
    selectMachine: 'Maschine auswählen',
    selectMachines: 'Maschinen auswählen',
    selectedGroups: 'Ausgewählte Gruppen',
    selectedMachines: 'Ausgewählte Maschinen',
    serverUnreachable: 'Server nicht erreichbar',
    switchToMachineSelection: 'Zur Maschinenauswahl wechseln'
  },
  message: {
    reload: 'Neu laden'
  },
  machinetab: {
    previousMachine: 'Vorherige Maschine',
    nextMachine: 'Nächste Maschine',
    serverUnreachable: 'Server nicht erreichbar'
  },
  machinetabnav: {
    previousMachine: 'Vorherige Maschine',
    nextMachine: 'Nächste Maschine'
  },
  milestonesadd: {
    addButton: 'HINZUFÜGEN',
    shortDescriptionColon: 'Kurzbeschreibung: ',
    whenColon: 'Zeitpunkt: '
  },
  milestonesmanager: {
    add: 'Meilenstein hinzufügen',
    day: 'Tag',
    description: 'Beschreibung',
    errorRemove: 'Fehler beim Entfernen eines Eintrags',
    machine: 'Maschine'
  },
  oeegauge: {
    oee: 'OEE',
    ooe: 'OOE',
    teep: 'TEEP'
  },
  performancetarget: {
    target: 'Zielwert'
  },
  periodmanager: {
    today: 'Heute'
  },
  periodtoolbar: {
    dialogTitle: 'Zeitraum einstellen',
    dayBtn: 'Tag',
    shiftBtn: 'Schicht',
    weekBtn: 'Woche',
    monthBtn: 'Monat',
    quarterBtn: 'Quartal',
    semesterBtn: 'Halbjahr',
    yearBtn: 'Jahr',
    emptyPeriodError: 'Leerer Zeitraum',
    endAfterMaxError: 'Enddatum/-uhrzeit liegt nach dem maximal zulässigen Datum/Uhrzeit',
    endBeforeMinError: 'Enddatum/-uhrzeit liegt vor dem minimal zulässigen Datum/Uhrzeit',
    endBeforeStartError: 'Enddatum/-uhrzeit liegt vor dem Startdatum/-uhrzeit',
    endNotValidError: 'Enddatum/-uhrzeit ist ungültig',
    startAfterMaxError: 'Startdatum/-uhrzeit liegt nach dem maximal zulässigen Datum/Uhrzeit',
    startBeforeMinError: 'Startdatum/-uhrzeit liegt vor dem minimal zulässigen Datum/Uhrzeit',
    startNotValidError: 'Startdatum/-uhrzeit ist ungültig'
  },
  production: {
    actual: 'Ist-Produktion',
    target: 'Soll-Produktion',
    preposition: 'um'
  },
  productionshiftgoal: {
    productionshiftgoal: 'Schichtziel'
  },
  productionstatelegend: {
    title: 'Produktionszustand'
  },
  productionstatelegends: {
    title: 'Produktionsstatus'
  },
  productiontrackergraph: {
    parts: 'Teile'
  },
  productiontrackertable: {
    actual: 'Ist',
    capacity: 'Kapazität',
    cumulative: 'kumulativ',
    hourly: 'stündlich',
    partsToMachine: 'zu bearbeitende Teile',
    reserveCapacity: 'Reservekapazität',
    summary: 'Zusammenfassung',
    target: 'Soll',
  },
  productionmachiningstatus: {
    outOfShift: 'Außerhalb der Schicht',
    shift: 'Schicht',
    notavailable: 'Nicht verfügbar'
  },
  progressbar: {
    processingTitle: 'Verarbeitung läuft...'
  },
  reasongroups: {
    title: 'Grund',
    textidleDefaultValue: 'Stillstand . Kurzstillstand . Stopp',
    idleTime: 'Stillstandszeit'
  },
  reasonslotlist: {
    idle: 'Stillstand',
    motion: 'In Betrieb',
    allPeriodsClassified: 'Alle Zeiträume sind klassifiziert',
    noPeriod: 'Kein auswählbarer Zeitraum im angegebenen Bereich',
    sectionTimeRangeTitle: 'Zeitraum auswählen',
    sectionPeriodTitle: 'Einen oder mehrere Stillstandszeiträume auswählen',
    sectionReasonTitle: 'Einen Grund auf den/die ausgewählten Zeitraum/Zeiträume anwenden',
    optionIdentified: 'Klassifizierte Stillstandszeiträume anzeigen',
    optionRunning: 'Aktive Zeiträume anzeigen',
  },
  unansweredreasonnumber: {
    dataToClassified: 'Stillstand zu klassifizieren',
    dataToClassifiedPlural: 'Stillstände zu klassifizieren',
    pastReasonData: 'Vergangene Gründe',
    pastTooltip: 'Vergangene Gründe einsehen oder ändern',
  },
  unansweredreasonslotlist: {
    idle: 'Stillstand',
    motion: 'In Betrieb',
    noPeriod: 'Kein auswählbarer Zeitraum im angegebenen Bereich',
    allReasons: 'Alle Gründe',
    defineReason: 'Grund festlegen',
    sectionTimeRangeTitle: 'Zeitraum auswählen',
    sectionPeriodTitle: 'Einen oder mehrere Stillstandszeiträume auswählen',
    sectionReasonTitle: 'Einen Grund auf den/die ausgewählten Zeitraum/Zeiträume anwenden',
    optionIdentified: 'Klassifizierte Stillstandszeiträume anzeigen',
    optionRunning: 'Aktive Zeiträume anzeigen',
    advanced: 'Erweitert',
    seeAllReasons: 'Alle Gründe anzeigen',
  },
  classifiedreasonslotlist: {
    idle: 'Stillstand',
    motion: 'In Betrieb',
    noPeriod: 'Kein auswählbarer Zeitraum im angegebenen Bereich',
    allPeriodsClassified: 'Alle Stillstandszeiträume sind klassifiziert',
    defineReason: 'Grund festlegen',
    advanced: 'Erweitert',
    seeUnansweredOnly: 'Nur nicht klassifizierte',
    seeAllReasons: 'Alle Gründe anzeigen',
  },
  reportdatetime: {
    typeExplicit: 'Von... bis...',
    typeSince: 'Seit...',
    typePast: 'Vergangenheit',
    typeCurrent: 'Aktuell',
    unitHours: 'Stunde(n)',
    unitShifts: 'Schicht(en)',
    unitDays: 'Tag(e)',
    unitWeeks: 'Woche(n)',
    unitMonths: 'Monat(e)',
    unitQuarters: 'Quartal(e)',
    unitYears: 'Jahr(e)',
    current1Hour: '1 Stunde',
    current1Shift: '1 Schicht',
    currentToday: 'heute',
    currentTodayYesterday: 'heute + gestern',
    current1Week: '1 Woche',
    current2Weeks: '2 Wochen',
    current1Month: '1 Monat',
    current1Quarter: '1 Quartal',
    current1Year: '1 Jahr',
    invalidGroupDisplayForm: 'Ungültiges Attribut groupDisplayForm',
    invalidGroupName: 'Ungültiger Gruppenname',
    invalidDataType: 'Ungültiger Datentyp',
  },
  runninglegends: {
    title: 'Aktivitätsstatus',
    textidle: 'Stillstand . Kurzstillstand . Stopp',
    textrunning: 'In Betrieb'
  },
  savemachinestatetemplate: {
    changeMachineStateButton: 'Geplanten Zustand ändern',
    changeMachineStateTitle: 'Geplanten Zustand ändern',
    switch: 'Wechseln zu '
  },
  savereason: {
    applicableReasons: 'Anwendbare Gründe',
    apply: 'Anwenden',
    applyWithComment: 'Anwenden mit Kommentar',
    comment: 'Kommentar',
    currentReasonColon: 'Aktueller Grund: ',
    errorNoDetails: 'Bitte einen Kommentar hinzufügen',
    machineColon: 'Maschine: ',
    modesColon: 'Modi: ',
    multiple: 'mehrere',
    noPeriod: 'Kein Zeitraum',
    noSelectedPeriod: 'Kein Zeitraum ausgewählt',
    nSelectedPeriods: 'ausgewählte Zeiträume',
    periodColon: 'Zeitraum: ',
    periods: 'Zeiträume',
    reasonColon: 'Grund: ',
    reasonDetailsTitle: 'Grunddetails',
    resetReasonButton: 'Zurücksetzen',
    saveReasonTitle: 'Grund festlegen',
    selectedPeriodsColon: 'Ausgewählter/Ausgewählte Zeitraum/Zeiträume: ',
    split: 'Aufteilen',
    withComment: 'mit Kommentar'
  },
  savescrapreason: {
    submitbutton: 'Bestätigen',
    detailsbutton: 'Mit Details',
    machineColon: 'Maschine: ',
    reasonColon: 'Grund: ',
    scrapreasons: 'Ausschussklassifizierung',
    reasonDetailsTitle: 'Grunddetails',
    errorNoDetails: 'Bitte einen Kommentar hinzufügen',
    validparts: 'Gutteile',
    noreason: 'Für diese Maschine ist kein Ausschussgrund konfiguriert'
  },
  scrapclassification: {
    title: 'Ausschuss melden',
    partcount: 'Teileanzahl: ',
    scrapcount: 'Ausschussanzahl: ',
    unproducedcount: 'Nicht produzierte Teile: ',
    setupcount: 'Einrichtteile: ',
    noOperation: 'Kein Vorgang',
  },
  scrapstatus: {
    shiftscrap: 'Schichtausschuss',
    dayscrap: 'Tagesausschuss',
    scrapDeclaration: 'Ausschuss melden'
  },
  saveserialnumber: {
    serialNumberPlaceholder: 'Seriennummer...'
  },
  sequencebar: {
    sequence: 'Sequenz '
  },
  setupmachine: {
    noOperation: 'Kein Vorgang',
    setupsince: 'Rüsten seit: '
  },
  stopclassification: {
    title: 'Ungeplante Stillstände',
    options: 'Erweiterte Optionen',
    reasonDetailsTitle: 'Grunddetails',
  },
  reasoncommentdialog: {
    machineColon: 'Maschine: ',
    periodColon: 'Zeitraum: ',
    reasonColon: 'Grund: ',
  },
  taskslist: {
    Late: 'Überfällig',
    lateTextAfter: 'her',
    lateTextBefore: 'vor',
    Todo: 'Ausstehend',
    todoTextAfter: 'verbleibend',
    todoTextBefore: 'noch',
    Upcoming: 'Bevorstehend',
    upcomingTextAfter: '',
    upcomingTextBefore: 'in',
    type: {
      ITaskTemplateMaintenance: 'Wartung',
      ITaskTemplateQuality: 'Qualität',
      ITaskTemplateDocAck: 'Dokumentation',
      ITaskTemplateShiftChangeAck: 'Schichtbeginn',
      ITaskTemplateShiftChangeMessage: 'Schichtende'
    }
  },
  task: {
    Late: 'Überfällig',
    Todo: 'Ausstehend',
    Upcoming: 'Bevorstehend',
  },
  toollifemachine: {
    noOperation: 'Kein Vorgang'
  },
  tr: {
    invalidKey: 'Ungültiger Schlüssel',
  },
  saveworkinfo: {
    WorkInfoTitle: 'Fertigungsauftrag / Arbeitsgang'
  },
  rotationprogress: {
    page: 'Seite'
  },
  partproductionstatuspie: {
    noProductionInformation: 'Keine Produktionsinformationen für diese Maschine / Gruppe'
  },
  validatetoken: {
    noRoleDefined: 'Für diese Anmeldung ist keine Rolle definiert. Bitte die Konfiguration ändern.'
  },
  workexplorer: {
    checkLimits: 'Grenzwerte prüfen',
    fillMandatoryField: 'Bitte das Pflichtfeld ausfüllen !',
    reload: 'Neu laden',
    saveNew: 'Neu speichern'
  },
  workinfoslotlist: {
    noOperation: 'Kein Vorgang',
    missingOperation: 'Vorgang fehlt',
    missing: 'Fehlt',
    headerTimeRange: '1. Zeitraum',
    headerWorkInformations: '2. Zeiträume der Arbeitsinformationen'
  },
  workselection: {
    searchPlaceholder: 'Suche…'
  }
};

// - ja translation

ATSORA_LOCALE_CATALOG.ja.general = {
  title: 'Atsora Tracking',
  roles: {
    operator: 'オペレーター',
    manager: 'マネージャー',
    maintenance: '保全',
    live: 'ライブ',
    support: 'サポート',
    dev: '開発',
    liveadmin: 'ライブ'
  },
  toolLabels: {
    exp: '期限切れのみ',
    in1h: '1時間以内に期限切れ',
    in2h: '2時間以内に期限切れ',
    in4h: '4時間以内に期限切れ',
    in8h: '8時間以内に期限切れ',
    in12h: '12時間以内に期限切れ'
  }
};

/*
 * Components translations
 */
ATSORA_LOCALE_COMPONENT_CATALOG.ja = {
  homeBtn: 'ホーム',
  changebutton: '変更',
  contactsupport: 'サポートにお問い合わせください',
  loadingDots: '読み込み中…',
  noDataTooOld: 'N/A',
  missingconfiguration: '設定がありません',
  errorColon: 'エラー：',
  errorTitle: 'エラー',
  errorWhileSaving: '保存中にエラーが発生しました',
  timeoutError: 'タイムアウト',
  waitingPath: 'パスを待機中',
  error: {
    emptyRange: '範囲が空です',
    emptyPeriod: '期間が空です',
    invalidMachineId: '無効な machine-id',
    invalidRange: '無効な範囲',
    missingMachineContext: '設備コンテキストがありません',
    missingMotionContext: '稼働コンテキストがありません',
    missingParam: 'パラメーターがありません',
    missingRange: '範囲がありません',
    missingWhen: '日時がありません',
    noData: 'データなし',
    noDataAvailable: '利用可能なデータがありません',
    noFlowDefined: 'フローが定義されていません。サポートにお問い合わせください',
    noMachineOrGroupToDisplay: '表示する設備またはグループがありません',
    selectMachine: '設備を選択してください',
    selectMachineGroup: '設備または設備グループを選択してください',
  },
  checkconfigupdate: {
    configChanged: 'サーバーの設定が変更されました'
  },
  checkversion: {
    versionChanged: 'バージョンが変更されました'
  },
  checkcurrenttime: {
    syncTime: '日付と時刻を同期してください'
  },
  checkserveraccess: {
    errorDatabaseAccess: 'データベースへのアクセスを確認してください',
    errorServerAccess: 'サーバーへのアクセスを確認してください'
  },
  checkpath: {
    errorServerAccessOrPath: 'サーバーへのアクセス（またはパス）を確認してください',
    skipWebService: 'Web サービスのパスをスキップ'
  },
  currentcncvalue: {
    noDataTooOld: 'N/A'
  },
  currenticoncncalarm: {
    iconTooltip: ' ' // Never used because specific alarm tooltip
  },
  currenticonnextstop: {
    iconTooltip: '次の停止'
  },
  currenticonunansweredreason: {
    iconTooltip: '未回答の設備状態'
  },
  currenticonworkinformation: {
    iconTooltip: 'ジョブまたは工程が未定義'
  },
  currenttool: {
    noDataTooOld: 'N/A'
  },
  currentsequence: {
    noDataTooOld: '-', // N/A'
  },
  cyclesinperiod: {
    missing: 'なし',
    saveSerialNumber: 'シリアル番号を保存'
  },
  datetimerange: {
    emptyPeriodError: '期間が空です',
    emptyPeriodMessage: '警告：期間が空です',
    endAfterMaxError: '終了日時が許容される最大日時より後です',
    endBeforeMinError: '終了日時が許容される最小日時より前です',
    endBeforeStartError: '終了日時が開始日時より前です',
    endNotValidError: '終了日時が無効です',
    fromNow: '現在から終了なし',
    invalidDatesError: '有効な日付を入力してください',
    noEnd: '終了日なし',
    selectAnd: ' から ',
    selectBetween: '期間を選択：',
    selectFrom: '期間を選択：',
    splitPeriod: '期間を分割',
    selectPeriod: '期間を選択',
    startAfterMaxError: '開始日時が許容される最大日時より後です',
    startBeforeMinError: '開始日時が許容される最小日時より前です',
    startNotValidError: '開始日時が無効です'
  },
  detailedcncvaluesat: {
    true: '真',
    false: '偽'
  },
  detailedreasonat: {
    seeAllReasons: 'クリックしてすべての理由を表示'
  },
  detailedalarmsat: {
    focused: '注目',
    unknown: '不明',
    ignored: '無視'
  },
  detailsViewSubTitles: {
    reason: '理由',
    machinemode: '設備モード',
    machinestatetemplate: '予定ステータス',
    observationstate: '計画状態',
    operationcycle: 'サイクル',
    productionstate: '生産状態',
    shift: 'シフト',
    cncvalue: 'CNC 値',
    cncalarms: 'CNC アラーム',
    workinfo: 'ジョブ',
    sequence: '加工シーケンス',
    isofile: 'NC プログラム',
    partgoal: '個数'
  },
  groupArray: {
    noMachine: '選択に設備がありません'
  },
  lastmachinestatus: {
    currentReasonColon: '現在の理由：',
    pastReasonData: '過去の理由の詳細',
    pastTooltip: '過去の理由の詳細を表示または変更',
    tooOld: '理由が古すぎます'
  },
  lastmachinestatetemplate: {
    scheduledStatus: '予定ステータス：'
  },
  lastserialnumber: {
    missing: 'なし',
    noCycle: 'サイクルなし',
    currentserialnumber: 'シリアル番号：',
    pastserialnumber: '過去のデータ',
    currentTooltip: '現在のシリアル番号を変更',
    pastTooltip: '過去のシリアル番号',
    save: 'シリアル番号を保存',
    selectPeriod: '期間を選択'
  },
  lastworkinformation: {
    noOperation: ' ',
    pastdata: '過去のデータ',
    pastTooltip: ''
  },
  lastworkinformationbar: {
    noOperation: '工程なし',
    pastdata: '過去のデータ',
    pastTooltip: ''
  },
  loginchangepassword: {
    invalidPassword: '無効なパスワード',
    newPasswordsMismatch: '新しいパスワードが一致しません',
    user: 'ユーザー：',
    oldPassword: '現在のパスワード：',
    newPassword: '新しいパスワード：',
  },
  loginchangepasswordbutton: {
    changePassword: 'パスワードを変更'
  },
  loginconnection: {
    user: 'ユーザー：',
    connectWith: '接続方法：'
  },
  loginpassword: {
    deniedError: 'ユーザー名またはパスワードが無効です',
    noRoleError: 'このログインにはロールが定義されていません。設定を変更してください',
    user: 'ユーザー：',
    password: 'パスワード：',
    stayConnected: 'ログインしたままにする',
    loginButton: 'ログイン'
  },
  loginpasswordbutton: {
    login: 'ログイン',
    label: 'ユーザー／パスワードでログイン',
    tooltip: 'パスワードでログイン'
  },
  machinedisplay: {
    invalidMachineGroup: '無効な設備またはグループ'
  },
  machinemodecolorlegend: {
    title: '設備モード'
  },
  machinemodecolorlegends: {
    title: '設備モード'
  },
  machinemodelegends: {
    title: '設備モード'
  },
  machineselection: {
    selectedTitle: '選択済み',
    clearButton: 'クリア',
    dynamicKey: '動的',
    errorMissingUnique: '設備を1台選択してください',
    errorMissing: '設備を1台以上選択してください',
    errorMissingGroup: 'グループを1つ以上選択してください',
    errorMissingMachineInGroup: '設備を1台以上含むグループを選択してください',
    groupKey: 'G',
    groupsButton: 'グループ別',
    machineKey: 'M',
    machinesButton: '設備別',
    noMachineSelection: '設備が選択されていません',
    noSelectedMachine: '選択された設備がありません',
    noSelection: '選択なし',
    previewMachines: '設備をプレビュー',
    searchDots: '検索…',
    selectMachine: '設備を選択',
    selectMachines: '設備を選択',
    selectedGroups: '選択したグループ',
    selectedMachines: '選択した設備',
    serverUnreachable: 'サーバーに接続できません',
    switchToMachineSelection: '設備選択に切り替え'
  },
  message: {
    reload: '再読み込み'
  },
  machinetab: {
    previousMachine: '前の設備',
    nextMachine: '次の設備',
    serverUnreachable: 'サーバーに接続できません'
  },
  machinetabnav: {
    previousMachine: '前の設備',
    nextMachine: '次の設備'
  },
  milestonesadd: {
    addButton: '追加',
    shortDescriptionColon: '概要：',
    whenColon: '日時：'
  },
  milestonesmanager: {
    add: 'マイルストーンを追加',
    day: '日',
    description: '説明',
    errorRemove: '項目の削除中にエラーが発生しました',
    machine: '設備'
  },
  oeegauge: {
    oee: 'OEE',
    ooe: 'OOE',
    teep: 'TEEP'
  },
  performancetarget: {
    target: '目標'
  },
  periodmanager: {
    today: '今日'
  },
  periodtoolbar: {
    dialogTitle: '日時範囲の設定',
    dayBtn: '日',
    shiftBtn: 'シフト',
    weekBtn: '週',
    monthBtn: '月',
    quarterBtn: '四半期',
    semesterBtn: '半期',
    yearBtn: '年',
    emptyPeriodError: '期間が空です',
    endAfterMaxError: '終了日時が許容される最大日時より後です',
    endBeforeMinError: '終了日時が許容される最小日時より前です',
    endBeforeStartError: '終了日時が開始日時より前です',
    endNotValidError: '終了日時が無効です',
    startAfterMaxError: '開始日時が許容される最大日時より後です',
    startBeforeMinError: '開始日時が許容される最小日時より前です',
    startNotValidError: '開始日時が無効です'
  },
  production: {
    actual: '実績',
    target: '目標',
    preposition: '時刻'
  },
  productionshiftgoal: {
    productionshiftgoal: 'シフト生産目標'
  },
  productionstatelegend: {
    title: '生産状態'
  },
  productionstatelegends: {
    title: '生産状態'
  },
  productiontrackergraph: {
    parts: '個'
  },
  productiontrackertable: {
    actual: '実績',
    capacity: '能力',
    cumulative: '累計',
    hourly: '時間別',
    partsToMachine: '加工予定数',
    reserveCapacity: '余力',
    summary: '集計',
    target: '目標',

  },
  productionmachiningstatus: {
    outOfShift: 'シフト外',
    shift: 'シフト',
    notavailable: '利用不可'
  },
  progressbar: {
    processingTitle: '処理中…'
  },
  reasongroups: {
    title: '理由',
    textidleDefaultValue: 'アイドル・短時間停止・停止',
    idleTime: 'アイドル時間'
  },
  reasonslotlist: {
    idle: 'アイドル',
    motion: '稼働',
    allPeriodsClassified: 'すべての期間が分類済みです',
    noPeriod: '指定範囲に選択可能な期間がありません',
    sectionTimeRangeTitle: '時間範囲を選択',
    sectionPeriodTitle: 'アイドル期間を1つ以上選択',
    sectionReasonTitle: '選択した期間に理由を適用',
    optionIdentified: '特定済みのアイドル期間を表示',
    optionRunning: '稼働期間を表示',
  },
  unansweredreasonnumber: {
    dataToClassified: '件の未分類の停止',
    dataToClassifiedPlural: '件の未分類の停止',
    pastReasonData: '過去の理由の詳細',
    pastTooltip: '過去の理由の詳細を表示または変更',
  },
  unansweredreasonslotlist: {
    idle: 'アイドル',
    motion: '稼働',
    noPeriod: '指定範囲に選択可能な期間がありません',
    allReasons: 'すべての理由',
    defineReason: '理由を設定',
    sectionTimeRangeTitle: '時間範囲を選択',
    sectionPeriodTitle: 'アイドル期間を1つ以上選択',
    sectionReasonTitle: '選択した期間に理由を適用',
    optionIdentified: '特定済みのアイドル期間を表示',
    optionRunning: '稼働期間を表示',
    advanced: '詳細',
    seeAllReasons: 'すべての理由を表示',
  },
  classifiedreasonslotlist: {
    idle: 'アイドル',
    motion: '稼働',
    noPeriod: '指定範囲に選択可能な期間がありません',
    allPeriodsClassified: 'すべての停止期間が分類済みです',
    defineReason: '理由を設定',
    advanced: '詳細',
    seeUnansweredOnly: '未回答のみ',
  },
  reportdatetime: {
    typeExplicit: '期間指定',
    typeSince: '開始日時から',
    typePast: '過去',
    typeCurrent: '現在',
    unitHours: '時間',
    unitShifts: 'シフト',
    unitDays: '日',
    unitWeeks: '週',
    unitMonths: 'か月',
    unitQuarters: '四半期',
    unitYears: '年',
    current1Hour: '1時間',
    current1Shift: '1シフト',
    currentToday: '今日',
    currentTodayYesterday: '今日＋昨日',
    current1Week: '1週間',
    current2Weeks: '2週間',
    current1Month: '1か月',
    current1Quarter: '1四半期',
    current1Year: '1年',
    invalidGroupDisplayForm: '無効な groupDisplayForm',
    invalidGroupName: '無効な groupName',
    invalidDataType: '無効な dataType',
  },
  runninglegends: {
    title: '稼働状態',
    textidle: 'アイドル・短時間停止・停止',
    textrunning: '稼働中'
  },
  savemachinestatetemplate: {
    changeMachineStateButton: '設備状態を変更',
    changeMachineStateTitle: '設備状態を変更',
    switch: '切り替え先：'
  },
  savereason: {
    applicableReasons: '適用可能な理由',
    apply: '適用',
    applyWithComment: 'コメント付きで適用',
    comment: 'コメント',
    currentReasonColon: '現在の理由：',
    errorNoDetails: 'コメントを入力してください',
    machineColon: '設備：',
    modesColon: 'モード：',
    multiple: '複数',
    noPeriod: '期間なし',
    noSelectedPeriod: '期間が選択されていません',
    nSelectedPeriods: '件の選択期間',
    periodColon: '期間：',
    periods: '期間',
    reasonColon: '理由：',
    reasonDetailsTitle: '理由の詳細',
    resetReasonButton: '既定に戻す',
    saveReasonTitle: '理由を設定',
    selectedPeriodsColon: '選択した期間：',
    split: '分割',
    withComment: 'コメント付き'
  },
  savescrapreason: {
    submitbutton: '送信',
    detailsbutton: '詳細付き',
    machineColon: '設備：',
    reasonColon: '理由：',
    scrapreasons: '不良分類',
    reasonDetailsTitle: '理由の詳細',
    errorNoDetails: 'コメントを入力してください',
    validparts: '良品数',
    noreason: 'この機械には不良理由が設定されていません'
  },
  scrapclassification: {
    title: '不良を登録',
    partcount: '生産数：',
    scrapcount: '不良数：',
    unproducedcount: '未生産数：',
    setupcount: '段取り品数：',
    noOperation: '工程なし',
  },
  scrapstatus: {
    shiftscrap: 'シフトの不良',
    dayscrap: '当日の不良',
    scrapDeclaration: '不良登録'
  },
  saveserialnumber: {
    serialNumberPlaceholder: 'シリアル番号…'
  },
  sequencebar: {
    'sequence': 'シーケンス '
  },
  setupmachine: {
    noOperation: '工程なし',
    setupsince: '段取り開始：'
  },
  stopclassification: {
    title: '停止',
    options: '詳細オプション',
    reasonDetailsTitle: '理由の詳細',
  },
  reasoncommentdialog: {
    machineColon: '設備：',
    periodColon: '期間：',
    reasonColon: '理由：',
  },
  taskslist: {
    Late: '遅延',
    lateTextAfter: '前',
    lateTextBefore: '',
    Todo: '未実施',
    todoTextAfter: '',
    todoTextBefore: '残り ',
    Upcoming: '予定',
    upcomingTextAfter: '後',
    upcomingTextBefore: '',
    type: {
      ITaskTemplateMaintenance: 'メンテナンス',
      ITaskTemplateQuality: '品質',
      ITaskTemplateDocAck: 'ドキュメント',
      ITaskTemplateShiftChangeAck: 'シフト開始',
      ITaskTemplateShiftChangeMessage: 'シフト終了'
    }
  },
  task: {
    Late: '遅延',
    Todo: '未実施',
    Upcoming: '予定',
  },
  toollifemachine: {
    noOperation: '工程なし'
  },
  tr: {
    invalidKey: '無効なキー',
  },
  saveworkinfo: {
    WorkInfoTitle: '作業情報'
  },
  rotationprogress: {
    page: 'ページ'
  },
  partproductionstatuspie: {
    noProductionInformation: 'この設備／グループの生産情報がありません'
  },
  validatetoken: {
    noRoleDefined: 'このログインにはロールが定義されていません。設定を変更してください。'
  },
  workexplorer: {
    checkLimits: '制限を確認',
    fillMandatoryField: '必須項目を入力してください',
    reload: '再読み込み',
    saveNew: '新規保存'
  },
  workinfoslotlist: {
    noOperation: '工程なし',
    missingOperation: '工程がありません',
    missing: 'なし',
    headerTimeRange: '1. 時間範囲',
    headerWorkInformations: '2. 作業情報の期間'
  },
  workselection: {
    searchPlaceholder: '検索…'
  }
};

function setAtsoraLocale (locale) {
  if (typeof moment !== 'undefined') {
    moment.locale(locale);
  }
  ATSORA_CATALOG = ATSORA_LOCALE_CATALOG[locale];
  ATSORA_COMPONENT_CATALOG = ATSORA_LOCALE_COMPONENT_CATALOG[locale];
  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.setAttribute('lang', locale);
  }
}

// Set the 'default' locale by default
setAtsoraLocale('default');
