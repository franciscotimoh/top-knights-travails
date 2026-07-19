// WHY THIS FILE EXISTS:
// Jest and webpack are two separate tools that both need to understand your
// source files, but they do it in completely different ways.
//
// - Webpack's loaders (css-loader, html-loader, asset/resource, etc.) teach
//   webpack how to bundle non-JS files (CSS, HTML, images) for the browser.
// - Jest runs your code directly in Node to execute tests. It knows nothing
//   about webpack's loaders. If a file you're testing (even indirectly,
//   through an import chain) does `import "./something.css"`, Jest will try
//   to load that file and parse it AS JAVASCRIPT, and crash with
//   "SyntaxError: Unexpected token" the moment it hits real CSS/HTML syntax.
//
// FIX: moduleNameMapper intercepts these imports before Jest tries to
// resolve them for real, and redirects them to lightweight stub files in
// __mocks__/ that export harmless placeholder values. Jest doesn't care
// what the CSS/image actually contains for unit testing purposes — it just
// needs the import statement to not blow up.
//
// RULE OF THUMB: every non-JS file type your webpack config has a loader
// for (module.rules in webpack.common.js) is a candidate for a
// moduleNameMapper entry here too. If you add a new webpack loader for a
// new file type later (e.g. .woff fonts, .mp4 video), and then write a
// test that imports a file which pulls in that asset type, you'll hit the
// same "Unexpected token" error again — come back here and add a matching
// regex + mock.

export default {
    moduleNameMapper: {
        "\\.(css|less|scss)$": "<rootDir>/__mocks__/styleMock.js",
        "\\.(png|jpg|jpeg|gif|svg)$": "<rootDir>/__mocks__/fileMock.js",
        "\\.html$": "<rootDir>/__mocks__/fileMock.js",
    },
    setupFilesAfterEnv: ["jest-extended/all"],
};
