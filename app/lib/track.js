// Records an action in Umami. Links and buttons do not need this: give them a
// `data-umami-event` attribute instead. Does nothing when tracking is off or blocked.
export const track = (name, details) => {
    try {
        window.umami?.track(name, details);
    } catch {
        // Counting must never get in the visitor's way.
    }
};
