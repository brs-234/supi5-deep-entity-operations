/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"com/brs/sapui5odatamodelapp/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});
