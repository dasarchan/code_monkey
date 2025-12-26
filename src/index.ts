import {
  JupyterFrontEnd,
  JupyterFrontEndPlugin
} from '@jupyterlab/application';

import { ISettingRegistry } from '@jupyterlab/settingregistry';

import { requestAPI } from './request';

/**
 * Initialization data for the data_monkey extension.
 */
const plugin: JupyterFrontEndPlugin<void> = {
  id: 'data_monkey:plugin',
  description: 'A JupyterLab extension for data monkeys',
  autoStart: true,
  optional: [ISettingRegistry],
  activate: (app: JupyterFrontEnd, settingRegistry: ISettingRegistry | null) => {
    console.log('JupyterLab extension data_monkey is activated!');

    if (settingRegistry) {
      settingRegistry
        .load(plugin.id)
        .then(settings => {
          console.log('data_monkey settings loaded:', settings.composite);
        })
        .catch(reason => {
          console.error('Failed to load settings for data_monkey.', reason);
        });
    }

    requestAPI<any>('hello')
      .then(data => {
        console.log(data);
      })
      .catch(reason => {
        console.error(
          `The data_monkey server extension appears to be missing.\n${reason}`
        );
      });
  }
};

export default plugin;
