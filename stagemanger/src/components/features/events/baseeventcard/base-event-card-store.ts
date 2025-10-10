import { defineStore } from "pinia";

import Event from "../event-type.ts";

export const useBaseEventCardStore = defineStore("BaseEventCardStore", {
    state: (): BaseEventCardStoreState => {
        return {
            event: Event,
        };
    },
    actions: {},
});
