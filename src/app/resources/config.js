const baseURL = 'saneeitas.com'

// Enable localization
const i18n = false;

// Manage localized content in the messages folder
const i18nOptions = {
    locales: ['en'],
    defaultLocale: 'en'
}

const routes = {
    '/':        true,
    '/about':   true,
    '/work':    true,
    '/blog':    true,
    '/gallery': false,
}

// Enable password protection on selected routes
const protectedRoutes = {
}

const effects = {
    mask: 'cursor',
    gradient: {
        display: true,
        opacity: 0.4
    },
    dots: {
        display: true,
        opacity: 0.3,
        size: '24'
    },
    lines: {
        display: false,
    },
}

const style = {
    theme:       'dark',         // dark | light
    neutral:     'slate',        // sand | gray | slate — slate gives the deep navy feel from your brand
    brand:       'blue',         // blue matches your brand color #B4D6FB
    accent:      'cyan',         // cyan for secondary accent (sky blue)
    solid:       'contrast',     // color | contrast
    solidStyle:  'flat',         // flat | plastic
    border:      'conservative', // rounded | playful | conservative — professional, clean
    surface:     'translucent',  // filled | translucent
    transition:  'all'           // all | micro | macro
}

const display = {
    location: true,
    time:     true
}

const mailchimp = {
    action: 'https://url/subscribe/post?parameters',
    effects: {
        mask: 'topRight',
        gradient: {
            display: true,
            opacity: 0.6
        },
        dots: {
            display: false,
        },
        lines: {
            display: false,
        },
    }
}

export { routes, protectedRoutes, effects, style, display, mailchimp, baseURL, i18n, i18nOptions };
