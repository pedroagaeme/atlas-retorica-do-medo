import { useLayout } from '../../lib/viewport';
import Arrive from '../../map/Arrive';
import MapStory from '../../map/MapStory';
import Budapest from '../02-budapeste/Reading';
import Mobile from '../03-america-latina/Mobile';
import Tablet from '../03-america-latina/Tablet';
import s from './index.module.css';

/** Sections 2 and 3: the same map app, so the map carries on from Budapest to Latin America. */
export default function Atlas() {
  const { variant } = useLayout();
  return (
    <MapStory>
      {variant === 'tablet' ? (
        <>
          <div className={s.chapter} data-map-chapter="hungary">
            <div className={s.column}>
              <Budapest />
            </div>
          </div>
          <div data-section="3">
            <Tablet />
          </div>
        </>
      ) : (
        <>
          <div data-map-stop="hungary" />
          <Arrive>
            <Budapest />
          </Arrive>
          <div data-section="3">
            <Mobile />
          </div>
        </>
      )}
    </MapStory>
  );
}
