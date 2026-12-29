import React from 'react';
import {test} from '../../../playwright/core';

import {ContainerScroll as Stories} from './stories-to-test';

test('ReactUnipika: first render', async ({mount, expectScreenshot, page}) => {
    await mount(<Stories.Json />, {width: 1280});
    await expectScreenshot({component: page});
});

test('ReactUnipika: search key match', async ({mount, expectScreenshot, page}) => {
    await mount(<Stories.Json />, {width: 1280});

    await page.getByTestId('qa:structuredyson:search').locator('input').fill('timestamp');

    await expectScreenshot({component: page});
});

test('ReactUnipika: search key match in collapsed tree', async ({
    mount,
    expectScreenshot,
    page,
}) => {
    await mount(<Stories.Json />, {width: 1280});

    await page.getByTestId('qa:structuredyson:search').locator('input').fill('timestamp');
    await page.getByTestId('qa:structuredyson:collapse-all').click();

    await expectScreenshot({component: page});
});

test('ReactUnipika: search next', async ({mount, expectScreenshot, page}) => {
    await mount(<Stories.Json />, {width: 1280});

    await page.getByTestId('qa:structuredyson:search').locator('input').fill('level10_item0');
    await page.getByTestId('qa:structuredyson:search:next').click();
    await expectScreenshot({component: page});
});

test('ReactUnipika: search next by Enter', async ({mount, expectScreenshot, page}) => {
    await mount(<Stories.Json />, {width: 1280});

    await page.getByTestId('qa:structuredyson:search').locator('input').fill('level10_item0');

    await page.getByTestId('qa:structuredyson:search').locator('input').focus();
    await page.keyboard.press('Enter');

    await page.getByText('level8_item3').waitFor({state: 'visible'});

    await expectScreenshot({component: page});
});

test('ReactUnipika: search prev', async ({mount, expectScreenshot, page}) => {
    await mount(<Stories.Json />, {width: 1280});

    await page.getByTestId('qa:structuredyson:search').locator('input').fill('level10_item0');

    await page.getByTestId('qa:structuredyson:search:prev').click();
    await expectScreenshot({component: page});
});

test('ReactUnipika: search prev by SHIFT+Enter', async ({mount, expectScreenshot, page}) => {
    await mount(<Stories.Json />, {width: 1280});

    await page.getByTestId('qa:structuredyson:search').locator('input').fill('level10_item0');

    await page.getByTestId('qa:structuredyson:search').locator('input').focus();
    await page.keyboard.press('Shift+Enter');

    await page.getByText('level8_item3').waitFor({state: 'visible'});

    await expectScreenshot({component: page});
});

test('ReactUnipika: preview', async ({mount, expectScreenshot, page}) => {
    await mount(<Stories.Json />, {width: 1280});

    await page.getByTestId('qa:structuredyson:search').locator('input').fill('value-to-search');

    await page.locator('.g-ru-clickable-text').click();
    await page.getByRole('radio', {name: 'Raw'}).click();

    await expectScreenshot({component: page});
});

test('ReactUnipika:yson', async ({mount, expectScreenshot, page}) => {
    await mount(<Stories.Yson />, {width: 1280});

    await expectScreenshot({component: page});
});

test('ReactUnipika: with content above', async ({mount, expectScreenshot, page}) => {
    await mount(<Stories.WithContentAbove />, {width: 1280});

    await page.getByTestId('qa:structuredyson:search').locator('input').fill('level8_item4');

    await expectScreenshot({component: page});
});

test('ReactUnipika: json with container size', async ({mount, expectScreenshot, page}) => {
    await mount(<Stories.WithContainerSize />, {width: 1280});

    await expectScreenshot({component: page});
});

test('ReactUnipika: json with container size collapsed initially', async ({
    mount,
    expectScreenshot,
    page,
}) => {
    await mount(<Stories.WithContainerSizeCollapsed />, {width: 1280});

    await expectScreenshot({component: page});
});

test('ReactUnipika: search in collapsed - collapsed tree with search', async ({
    mount,
    expectScreenshot,
    page,
}) => {
    await mount(<Stories.Json />, {width: 1280});

    // Collapse all
    await page.getByTestId('qa:structuredyson:collapse-all').click();

    // Enter search term
    await page.getByTestId('qa:structuredyson:search').locator('input').fill('attr');

    // Wait for search to complete by checking match counter is updated
    await page.getByTestId('qa:structuredyson:search:match-counter').waitFor({state: 'visible'});
    await page
        .getByTestId('qa:structuredyson:search:match-counter')
        .filter({hasText: '1 / 9'})
        .waitFor();

    // Wait for the first match to be automatically expanded and highlighted text to be visible
    await page
        .locator('.g-ru-filtered-text_highlighted:has-text("attr")')
        .first()
        .waitFor({state: 'visible'});

    // Verify that only one highlighted element with "attr" is visible on screen
    const visibleHighlightedElements = await page
        .locator('.g-ru-filtered-text_highlighted:has-text("attr")')
        .filter({hasText: 'attr'})
        .count();
    if (visibleHighlightedElements !== 1) {
        throw new Error(
            `Expected 1 visible highlighted element with "attr", but found ${visibleHighlightedElements}`,
        );
    }

    await expectScreenshot({component: page});
});

test('ReactUnipika: search in collapsed - navigate forward', async ({
    mount,
    expectScreenshot,
    page,
}) => {
    await mount(<Stories.Json />, {width: 1280});

    // Collapse all
    await page.getByTestId('qa:structuredyson:collapse-all').click();

    // Enter search term
    await page.getByTestId('qa:structuredyson:search').locator('input').fill('attr');

    // Wait for search to complete by checking match counter is updated
    await page.getByTestId('qa:structuredyson:search:match-counter').waitFor({state: 'visible'});
    await page
        .getByTestId('qa:structuredyson:search:match-counter')
        .filter({hasText: '1 / 9'})
        .waitFor();

    // Navigate forward (should expand first collapsed node with match)
    await page.getByTestId('qa:structuredyson:search:next').click();

    // Wait for expansion and navigation by checking the match counter updates to show position
    await page
        .getByTestId('qa:structuredyson:search:match-counter')
        .filter({hasText: '2 / 9'})
        .waitFor();

    // Wait for the second match to be visible
    await page
        .locator('.g-ru-filtered-text_highlighted:has-text("attr")')
        .nth(1)
        .waitFor({state: 'visible'});

    // Verify that exactly 2 highlighted elements with "attr" are visible on screen
    const visibleHighlightedElements = await page
        .locator('.g-ru-filtered-text_highlighted:has-text("attr")')
        .filter({hasText: 'attr'})
        .count();
    if (visibleHighlightedElements !== 2) {
        throw new Error(
            `Expected 2 visible highlighted elements with "attr", but found ${visibleHighlightedElements}`,
        );
    }

    await expectScreenshot({component: page});
});

test('ReactUnipika: with error', async ({mount, expectScreenshot, page}) => {
    await mount(<Stories.WithError />, {width: 1280});

    await expectScreenshot({component: page});
});

test('ReactUnipika: check virtualization', async ({mount, expectScreenshot, page}) => {
    await mount(<Stories.Json />, {width: 1280});

    // Count initial rendered rows
    const initialRowCount = await page.locator('.gt-table__row').count();

    // The virtualizer measures the 300px client height: 15 rows plus 5 overscan rows.
    if (initialRowCount !== 20) {
        throw new Error(`Initially expected 20 rendered rows, but found ${initialRowCount}`);
    }

    await expectScreenshot({component: page});

    // Find the scroll container
    const scrollContainer = page.getByTestId('qa:scroll-container');

    // Scroll to the end of the page
    await scrollContainer.evaluate((el) => {
        el.scrollTop = el.scrollHeight;
    });

    // Wait for virtualization to render new rows
    await page.waitForTimeout(500);

    // Count rows after scrolling
    const finalRowCount = await page.locator('.gt-table__row').count();

    // Verify that exactly 21 rows are rendered (virtualization working)
    if (finalRowCount !== 18) {
        throw new Error(`Finally expected 18 rendered rows, but found ${finalRowCount}`);
    }

    // Check that element with data-index="88" is visible
    const element88 = page.locator('[data-index="88"]');
    await element88.waitFor({state: 'visible'});

    const isVisible = await element88.isVisible();
    if (!isVisible) {
        throw new Error('Element with data-index="88" is not visible after scrolling to the end');
    }

    await expectScreenshot({component: page});
});

test('ReactUnipika: with case insensitive search with matches', async ({
    mount,
    expectScreenshot,
    page,
}) => {
    await mount(<Stories.WithCaseInsensitiveSearch />, {width: 1280});

    await page.getByTestId('qa:structuredyson:search').locator('input').fill('Attr');

    await expectScreenshot({component: page});
});

test('ReactUnipika: with case insensitive search with matches 2', async ({
    mount,
    expectScreenshot,
    page,
}) => {
    await mount(<Stories.WithCaseInsensitiveSearch />, {width: 1280});

    await page.getByTestId('qa:structuredyson:search').locator('input').fill('attr');

    await expectScreenshot({component: page});
});

test('ReactUnipika: with case insensitive search navigation and toggle', async ({
    mount,
    expectScreenshot,
    page,
}) => {
    await mount(<Stories.WithCaseInsensitiveSearch />, {width: 1280});

    // Case-insensitive: "Type" (uppercase) finds lowercase "type", next navigation works
    await page.getByTestId('qa:structuredyson:search').locator('input').fill('Type');
    await page
        .getByTestId('qa:structuredyson:search:match-counter')
        .filter({hasText: '1 /'})
        .waitFor();
    await page.getByTestId('qa:structuredyson:search:next').click();
    await page
        .getByTestId('qa:structuredyson:search:match-counter')
        .filter({hasText: '2 /'})
        .waitFor();
    await expectScreenshot({component: page});

    // Toggle to case-sensitive: "Type_1" no longer matches lowercase "type_1"
    await page.getByTestId('qa:structuredyson:search').locator('input').fill('Type_1');
    await page.getByTestId('qa:case-sensitive-button').click();
    await expectScreenshot({component: page});
});

test('ReactUnipika: with case sensitive search no matches', async ({
    mount,
    expectScreenshot,
    page,
}) => {
    await mount(<Stories.Json />, {width: 1280});

    await page.getByTestId('qa:structuredyson:search').locator('input').fill('Attr');

    await expectScreenshot({component: page});
});

test('ReactUnipika: with case sensitive search with matches', async ({
    mount,
    expectScreenshot,
    page,
}) => {
    await mount(<Stories.Json />, {width: 1280});

    await page.getByTestId('qa:structuredyson:search').locator('input').fill('attr');

    await expectScreenshot({component: page});
});

test('ReactUnipika: with chevron collapse icon', async ({mount, expectScreenshot, page}) => {
    await mount(<Stories.WithChevronCollapseIcon />, {width: 1280});
    await expectScreenshot({component: page});
});

test('ReactUnipika: with chevron collapse icon - collapse', async ({
    mount,
    expectScreenshot,
    page,
}) => {
    await mount(<Stories.WithChevronCollapseIcon />, {width: 1280});

    // Click the first chevron button to collapse (chevron should change from Up to Right)
    await page.locator('.g-ru-cell__collapse button').first().click();

    await expectScreenshot({component: page});
});

test('ReactUnipika: with chevron collapse icon - expand', async ({
    mount,
    expectScreenshot,
    page,
}) => {
    await mount(<Stories.WithChevronCollapseIconInitiallyCollapsed />, {width: 1280});

    // Click the first chevron button to expand (chevron should change from Right to Up)
    await page.locator('.g-ru-cell__collapse button').first().click();

    await expectScreenshot({component: page});
});

test('ReactUnipika: with custom toolbar', async ({mount, expectScreenshot, page}) => {
    await mount(<Stories.WithCustomToolbar />, {width: 1280});
    await expectScreenshot({component: page});
});

test('ReactUnipika: with custom toolbar - search interaction', async ({
    mount,
    expectScreenshot,
    page,
}) => {
    await mount(<Stories.WithCustomToolbar />, {width: 1280});

    // Type in the custom search input
    await page.locator('[data-qa="custom-toolbar-search"]').fill('level8_item4');

    await expectScreenshot({component: page});
});

test('ReactUnipika: with custom toolbar - collapse all', async ({
    mount,
    expectScreenshot,
    page,
}) => {
    await mount(<Stories.WithCustomToolbar />, {width: 1280});

    // Click the toggle button to collapse all
    await page.locator('[data-qa="custom-toolbar-toggle"]').click();

    await expectScreenshot({component: page});
});

test('ReactUnipika: with row extra tools', async ({mount, expectScreenshot, page}) => {
    await mount(<Stories.WithRowExtraTools />, {width: 1280});

    await expectScreenshot({component: page});
});
