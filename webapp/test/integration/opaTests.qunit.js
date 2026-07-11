/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["employeedashboard/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
