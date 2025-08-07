// Copyright (c) 2021, Jörg Knobloch. All rights reserved.
/* global ExtensionCommon */

var OutlookABEnabler = class extends ExtensionCommon.ExtensionAPI {
  onStartup() {
    // From TB 89 onwards the first two will be set already.
    let uri = Services.prefs.getStringPref("ldap_2.servers.outlook.uri", "");
    if (!uri) Services.prefs.setStringPref("ldap_2.servers.outlook.uri", "moz-aboutlookdirectory:///");

    let desc = Services.prefs.getStringPref("ldap_2.servers.outlook.description", "");
    if (!desc) Services.prefs.setStringPref("ldap_2.servers.outlook.description", "Outlook");

    Services.prefs.setIntPref("ldap_2.servers.outlook.dirType", 3);
  }

  onShutdown(isAppShutdown) {
    if (isAppShutdown) return;
    Services.prefs.clearUserPref("ldap_2.servers.outlook.uri");
    Services.prefs.clearUserPref("ldap_2.servers.outlook.description");
    Services.prefs.clearUserPref("ldap_2.servers.outlook.dirType");
  }
};
