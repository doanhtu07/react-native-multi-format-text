# React Native Multi Format Text

You cannot freely render nested texts and have crazy styling + touch opacity on them at the same time in React Native

This is a known bug, and it's not fixed yet even in version 0.81

## Workaround

We can easily render these texts in DOM webviews

In Expo, this is fairly easy as demonstrated in `components/multi-format-text/expo-version-text.tsx`

But in bare React Native, I found it to be difficult to replicate matchContents, but it's not impossible

One implementation is demonstrated in `components/multi-format-text/bare-version-text/`

If you have better implementations that work reliably in bare React Native, feel free to make a PR and share with everyone
