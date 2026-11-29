import React from 'react';
import {AddonWikiEntryPage} from './index';
import {addonWikiRouteParams} from '../../wiki/routeParams';

export default function AddonWikiGeneratedEntry({routeData, ...props}) {
  return <AddonWikiEntryPage {...props} {...(routeData ?? addonWikiRouteParams(props.route.path))} />;
}
