import React, { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { EventType } from 'constants/eventType';
import Events from 'utils/events';

import VideoPage from './index';

vi.mock('apps/modern/components/AppToolbar/RemotePlayButton', () => ({ default: () => <button id='cast' /> }));
vi.mock('apps/modern/components/AppToolbar/SyncPlayButton', () => ({ default: () => <button id='syncplay' /> }));
vi.mock('components/viewManager/ViewManagerPage', () => ({ default: () => null }));
vi.mock('components/toolbar/UserMenuButton', () => ({ default: () => null }));
vi.mock('components/router/appRouter', () => ({ appRouter: { back: vi.fn() } }));
vi.mock('hooks/useApi', () => ({ useApi: () => ({}) }));
vi.mock('lib/globalize', () => ({ default: { translate: (key: string) => key } }));

describe('VideoPage', () => {
    let container: HTMLDivElement;
    let root: Root;

    const trigger = (type: EventType, value: unknown) => {
        act(() => {
            Events.trigger(document, type, [ value ]);
        });
        // Let the fade transition finish
        act(() => {
            vi.advanceTimersByTime(1000);
        });
    };

    const isVisible = (selector: string) => {
        const element = container.querySelector(selector);
        if (!element) throw new Error(`${selector} is not rendered`);
        return getComputedStyle(element).visibility !== 'hidden';
    };

    const getVisibility = () => ({
        back: isVisible('[aria-label="ButtonBack"]'),
        title: isVisible('p'),
        syncPlay: isVisible('#syncplay'),
        cast: isVisible('#cast')
    });

    const all = { back: true, title: true, syncPlay: true, cast: true };
    const none = { back: false, title: false, syncPlay: false, cast: false };
    const onlyBack = { ...none, back: true };

    beforeEach(() => {
        vi.useFakeTimers();
        vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
        container = document.createElement('div');
        document.body.appendChild(container);
        root = createRoot(container);
        act(() => root.render(<VideoPage />));
        trigger(EventType.VIDEO_TITLE_CHANGE, 'Episode');
    });

    afterEach(() => {
        act(() => root.unmount());
        container.remove();
        vi.unstubAllGlobals();
        vi.useRealTimers();
    });

    it('shows and hides all controls with the OSD', () => {
        expect(getVisibility()).toEqual(all);
        trigger(EventType.SHOW_VIDEO_OSD, false);
        expect(getVisibility()).toEqual(none);
        trigger(EventType.SHOW_VIDEO_OSD, true);
        expect(getVisibility()).toEqual(all);
    });

    it('keeps only the back button when the OSD is hidden during up next', () => {
        trigger(EventType.SHOW_VIDEO_OSD, false);
        trigger(EventType.SHOW_VIDEO_UP_NEXT, true);
        expect(getVisibility()).toEqual(onlyBack);

        trigger(EventType.SHOW_VIDEO_OSD, true);
        expect(getVisibility()).toEqual(all);
        trigger(EventType.SHOW_VIDEO_OSD, false);
        expect(getVisibility()).toEqual(onlyBack);

        trigger(EventType.SHOW_VIDEO_UP_NEXT, false);
        expect(getVisibility()).toEqual(none);
    });
});
