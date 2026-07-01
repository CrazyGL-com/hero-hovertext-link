import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroReady, type HeroComponentProps } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';

const W: Record<string, string> = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };

function HoverTextLinkHero(props: HeroComponentProps & Record<string, any>) {
	const { intro = 'We design,', link1Label = 'build', link1Url = '#build',
		mid = ', and', link2Label = 'ship', link2Url = '#ship', outro = 'products that earn trust.',
		textColor = '#ffffff', linkColor = '#ffd86b', hoverFill = '#5b8def',
		fontSize = 56, headingFontFamily = 'Inter', headingFontWeight = '600',
		transparentBackground = false, bgColor = '#0a0c14',
	} = props;
	const weight = W[String(headingFontWeight)] ?? '600';
	useHeroReady(props);
	React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit') return; try { loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700'] }); } catch { /* */ } }, [headingFontFamily]);
	const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", system-ui` : 'system-ui';

	return (
		<>
			<crazygl-stage style={{ background: transparentBackground ? 'transparent' : bgColor }} />
			<crazygl-content>
				<div className="crazygl-htl-wrap" style={{ fontFamily: ff, fontWeight: weight, fontSize: `${Math.max(16, fontSize)}px`, color: textColor }}>
					<span>{intro} </span>
					<a className="crazygl-htl-a" href={link1Url} style={{ color: linkColor, ['--cgl-htl-fill' as any]: hoverFill }}>
						<span className="crazygl-htl-label">{link1Label}</span>
						<span className="crazygl-htl-hover" aria-hidden="true">{link1Label}</span>
					</a>
					<span> {mid} </span>
					<a className="crazygl-htl-a" href={link2Url} style={{ color: linkColor, ['--cgl-htl-fill' as any]: hoverFill }}>
						<span className="crazygl-htl-label">{link2Label}</span>
						<span className="crazygl-htl-hover" aria-hidden="true">{link2Label}</span>
					</a>
					<span> {outro}</span>
				</div>
			</crazygl-content>
		</>
	);
}

export default function HoverTextLink(props: any) { return <CrazyGLWrapper hero={HoverTextLinkHero} metadata={metadata as any} {...props} />; }
export { metadata };
