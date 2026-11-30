declare const __MOP_APP_VERSION__: string;
export const appVersion1098 = __MOP_APP_VERSION__;
export const previewLabel1098 = appVersion1098.includes('-preview.') ? 'Preview.' + appVersion1098.split('-preview.')[1] : 'v' + appVersion1098;
