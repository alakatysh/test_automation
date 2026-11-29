import { test as base, expect } from '@playwright/test';
import { DropdownPage, CheckboxesPage, SliderPage } from '../pages/internet/forms.page';
import { TablesPage } from '../pages/internet/tables.page';
import { DialogsPage } from '../pages/internet/dialogs.page';
import { UploadPage, DownloadPage } from '../pages/internet/files.page';
import { WindowsPage, EditorPage } from '../pages/internet/browser-context.page';
import { DynamicPage } from '../pages/internet/dynamic.page';
import { StatusCodesPage } from '../pages/internet/status-codes.page';

type Fixtures = {
  dropdownPage: DropdownPage; checkboxesPage: CheckboxesPage; sliderPage: SliderPage;
  tablesPage: TablesPage; dialogsPage: DialogsPage; uploadPage: UploadPage;
  downloadPage: DownloadPage; windowsPage: WindowsPage; editorPage: EditorPage;
  dynamicPage: DynamicPage; statusCodesPage: StatusCodesPage;
};

export const test = base.extend<Fixtures>({
  dropdownPage: async ({ page }, use) => { await use(new DropdownPage(page)); },
  checkboxesPage: async ({ page }, use) => { await use(new CheckboxesPage(page)); },
  sliderPage: async ({ page }, use) => { await use(new SliderPage(page)); },
  tablesPage: async ({ page }, use) => { await use(new TablesPage(page)); },
  dialogsPage: async ({ page }, use) => { await use(new DialogsPage(page)); },
  uploadPage: async ({ page }, use) => { await use(new UploadPage(page)); },
  downloadPage: async ({ page }, use) => { await use(new DownloadPage(page)); },
  windowsPage: async ({ page }, use) => { await use(new WindowsPage(page)); },
  editorPage: async ({ page }, use) => { await use(new EditorPage(page)); },
  dynamicPage: async ({ page }, use) => { await use(new DynamicPage(page)); },
  statusCodesPage: async ({ page }, use) => { await use(new StatusCodesPage(page)); },
});

export { expect };
