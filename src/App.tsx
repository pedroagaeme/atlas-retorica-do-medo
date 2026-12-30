import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import Tablet from './device/Tablet';
import Flow from './flow/Flow';
import { DESIGN_WIDTH, LayoutContext, useLayoutMeasure } from './lib/viewport';
import { STATUS_BAR } from './device/size';
import { seekOpening } from './sections/00-abertura/playhead';
import HomeScreen from './sections/00-abertura/HomeScreen';
import { SettingsProvider } from './sections/07-ajustes';
import { TITLES, panesFor } from './sections';
import s from './App.module.css';

export default function App() {
  const layout = useLayoutMeasure();
  const { variant, zoom, device } = layout;
  const [section, setSection] = useState(0);

  useEffect(() => {
    document.title = section ? `${TITLES[section]} · Atlas da Retórica do Medo` : 'Atlas da Retórica do Medo';
  }, [section]);

  const panes = useMemo(() => panesFor(variant), [variant]);
  const screenHeight = device ? (device.height - 2 * device.bezel) / zoom - (device.bezel ? STATUS_BAR : 0) : 0;
  const style = {
    width: DESIGN_WIDTH[variant],
    zoom,
    '--zoom': zoom,
    '--vw': `${device ? DESIGN_WIDTH.tablet : layout.width / zoom}px`,
    '--screen-height': `${screenHeight}px`,
  } as CSSProperties;

  const canvas = (
    <main className={s.canvas} style={style} data-variant={variant}>
      <SettingsProvider>
        <Flow
          key={variant}
          panes={panes}
          home={<HomeScreen />}
          onOpening={seekOpening}
          onSection={setSection}
        />
      </SettingsProvider>
    </main>
  );
  return (
    <LayoutContext value={layout}>
      {device ? <Tablet>{canvas}</Tablet> : canvas}
    </LayoutContext>
  );
}
