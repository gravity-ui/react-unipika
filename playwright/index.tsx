import React from 'react';
import {beforeMount} from '@playwright/experimental-ct-react/hooks';

import {Provider, Toaster, ToasterProvider} from '@gravity-ui/uikit';

import '@gravity-ui/uikit/styles/styles.scss';
import '@gravity-ui/unipika/styles/unipika.scss';

const toaster = new Toaster();

beforeMount(async ({App}) => {
    return (
        <Provider theme="system">
            <ToasterProvider toaster={toaster}>
                <App />
            </ToasterProvider>
        </Provider>
    );
});
