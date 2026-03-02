import * as React from 'react';
import {useContext, useEffect} from 'react';
import {MapContext} from './map';
import type {MapInstance} from '../types/lib';

export function syncLayerOrder(map: MapInstance, desiredIds: string[]) {
  if (desiredIds.length < 2) return;
  const allLayers = map.getStyle()?.layers || [];

  let currentOrder = allLayers
    .filter(l => desiredIds.includes(l.id))
    .map(l => l.id);

  for (let i = 0; i < desiredIds.length - 1; i++) {
    const curr = desiredIds[i];
    const next = desiredIds[i + 1];
    const currIdx = currentOrder.indexOf(curr);
    const nextIdx = currentOrder.indexOf(next);

    if (currIdx > nextIdx) {
      map.moveLayer(curr, next);
      currentOrder.splice(currIdx, 1);
      currentOrder.splice(currentOrder.indexOf(next), 0, curr);
    }
  }
}

export type LayerOrderManagerProps = {
  children?: React.ReactNode;
};

export function LayerOrderManager({children}: LayerOrderManagerProps) {
  const map = useContext(MapContext)?.map?.getMap();

  const layerIds = React.Children.toArray(children)
    .filter(child => React.isValidElement(child) && (child as React.ReactElement).props.id)
    .map(child => (child as React.ReactElement).props.id as string);

  useEffect(() => {
    if (map) {
      syncLayerOrder(map, layerIds);
    }
  });

  return React.createElement(React.Fragment, null, children);
}
