import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroReady } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';
const W = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };
function HoverTextLinkHero(props) {
    const { intro = 'We design,', link1Label = 'build', link1Url = '#build', mid = ', and', link2Label = 'ship', link2Url = '#ship', outro = 'products that earn trust.', textColor = '#ffffff', linkColor = '#ffd86b', hoverFill = '#5b8def', fontSize = 56, headingFontFamily = 'Inter', headingFontWeight = '600', transparentBackground = false, bgColor = '#0a0c14', } = props;
    const weight = W[String(headingFontWeight)] ?? '600';
    useHeroReady(props);
    React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit')
        return; try {
        loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700'] });
    }
    catch { /* */ } }, [headingFontFamily]);
    const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", system-ui` : 'system-ui';
    return (_jsxs(_Fragment, { children: [_jsx("crazygl-stage", { style: { background: transparentBackground ? 'transparent' : bgColor } }), _jsx("crazygl-content", { children: _jsxs("div", { className: "crazygl-htl-wrap", style: { fontFamily: ff, fontWeight: weight, fontSize: `${Math.max(16, fontSize)}px`, color: textColor }, children: [_jsxs("span", { children: [intro, " "] }), _jsxs("a", { className: "crazygl-htl-a", href: link1Url, style: { color: linkColor, ['--cgl-htl-fill']: hoverFill }, children: [_jsx("span", { className: "crazygl-htl-label", children: link1Label }), _jsx("span", { className: "crazygl-htl-hover", "aria-hidden": "true", children: link1Label })] }), _jsxs("span", { children: [" ", mid, " "] }), _jsxs("a", { className: "crazygl-htl-a", href: link2Url, style: { color: linkColor, ['--cgl-htl-fill']: hoverFill }, children: [_jsx("span", { className: "crazygl-htl-label", children: link2Label }), _jsx("span", { className: "crazygl-htl-hover", "aria-hidden": "true", children: link2Label })] }), _jsxs("span", { children: [" ", outro] })] }) })] }));
}
export default function HoverTextLink(props) { return _jsx(CrazyGLWrapper, { hero: HoverTextLinkHero, metadata: metadata, ...props }); }
export { metadata };
