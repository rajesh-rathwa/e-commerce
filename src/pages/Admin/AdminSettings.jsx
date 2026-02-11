import React, { useState } from "react";

const AdminSettings = () => {
  const [settings, setSettings] = useState({
    storeOpen: true,
    emailNotifications: true,
    smsAlerts: false,
    autoRestock: true,
  });

  const toggle = (key) =>
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h2 className="text-2xl font-bold text-zinc-900 mb-2">Settings</h2>
        <p className="text-zinc-600">
          Configure store preferences and notification rules.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6 space-y-4">
          <h3 className="text-xl font-semibold text-zinc-900">
            Store Preferences
          </h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-zinc-900">Store Open</p>
              <p className="text-sm text-zinc-500">
                Enable customers to place orders.
              </p>
            </div>
            <button
              onClick={() => toggle("storeOpen")}
              className={`w-12 h-6 rounded-full relative transition-colors ${
                settings.storeOpen ? "bg-primary" : "bg-zinc-300"
              }`}
            >
              <span
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  settings.storeOpen ? "translate-x-6" : ""
                }`}
              />
            </button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-zinc-900">Auto Restock</p>
              <p className="text-sm text-zinc-500">
                Reorder low inventory automatically.
              </p>
            </div>
            <button
              onClick={() => toggle("autoRestock")}
              className={`w-12 h-6 rounded-full relative transition-colors ${
                settings.autoRestock ? "bg-primary" : "bg-zinc-300"
              }`}
            >
              <span
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  settings.autoRestock ? "translate-x-6" : ""
                }`}
              />
            </button>
          </div>
        </div>

        <div className="card p-6 space-y-4">
          <h3 className="text-xl font-semibold text-zinc-900">
            Notifications
          </h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-zinc-900">Email Alerts</p>
              <p className="text-sm text-zinc-500">
                Receive order updates by email.
              </p>
            </div>
            <button
              onClick={() => toggle("emailNotifications")}
              className={`w-12 h-6 rounded-full relative transition-colors ${
                settings.emailNotifications ? "bg-primary" : "bg-zinc-300"
              }`}
            >
              <span
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  settings.emailNotifications ? "translate-x-6" : ""
                }`}
              />
            </button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-zinc-900">SMS Alerts</p>
              <p className="text-sm text-zinc-500">
                Receive urgent updates by SMS.
              </p>
            </div>
            <button
              onClick={() => toggle("smsAlerts")}
              className={`w-12 h-6 rounded-full relative transition-colors ${
                settings.smsAlerts ? "bg-primary" : "bg-zinc-300"
              }`}
            >
              <span
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  settings.smsAlerts ? "translate-x-6" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-xl font-semibold text-zinc-900 mb-4">
          Store Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-2">
              Store Name
            </label>
            <input className="input-field" defaultValue="Grocery & Vegetables" />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-2">
              Support Email
            </label>
            <input className="input-field" defaultValue="support@grocery.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-2">
              Phone Number
            </label>
            <input className="input-field" defaultValue="+91 9874563210" />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-2">
              Default Currency
            </label>
            <select className="input-field">
              <option>USD</option>
              <option>INR</option>
              <option>EUR</option>
            </select>
          </div>
        </div>
        <button className="btn-primary mt-6">Save Changes</button>
      </div>
    </div>
  );
};

export default AdminSettings;
