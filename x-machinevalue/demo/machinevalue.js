// Copyright (C) 2026 Atsora Solutions
//
// SPDX-License-Identifier: Apache-2.0

import 'x-machinevalue/x-machinevalue';

import * as pulseConfig from 'pulseConfig';
pulseConfig.setGlobal('path', 'http://localhost:8082/');
import '@atsora/pomamo-web-service-simulation/scripts/GetMachine';
import '@atsora/pomamo-web-service-simulation/scripts/GetLastWorkInformationV3';
import '@atsora/pomamo-web-service-simulation/scripts/OperationProductionMachiningStatus';
import '@atsora/pomamo-web-service-simulation/scripts/Oee';
import '@atsora/pomamo-web-service-simulation/scripts/CurrentReason';
import '@atsora/pomamo-web-service-simulation/scripts/CycleProgress';
import '@atsora/pomamo-web-service-simulation/scripts/CncAlarm';
import '@atsora/pomamo-web-service-simulation/scripts/ToolLivesByMachine';
