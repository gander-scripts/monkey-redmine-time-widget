import {defineConfig} from 'vite';
import vue from '@vitejs/plugin-vue';
import monkey, {npmCdn} from 'vite-plugin-monkey';

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        vue(),
        monkey({
            entry: 'src/main.ts',
            userscript: {
                namespace: 'gander.dev/monkey',
                homepageURL: 'https://github.com/gander/monkey-redmine-time-widget',
                include: [
                    /\/issues\/\d+/,
                ],
                exclude: [
                    /\/issues\/\d+[.\/]/,
                ],
            },
            scriptFile: 'monkey-redmine-time-widget.user.js',
            externalGlobals: {
                vue: npmCdn.jsdelivr({name: 'Vue', path: 'dist/vue.global.prod.js', after: 'window.Vue = Vue;'}),
                pinia: npmCdn.jsdelivr({name: 'Pinia', path: 'dist/pinia.iife.js'}),
            },
        }),
    ],
});
