# Museum gallery preview · December 1, 2026

The development preview put the personal Imprint above a Greek-key plinth.
The shared floor stayed behind all three routes. Today looked left toward the
marbled wave and Reflect looked right into darker space. The original draft
includes Ionic pillars and Athena. The last preview used the floor, wave and
plinth. Individual reveals and Athena were deferred.

- [Original draft](os-gallery-draft.png)
- [Floor](os-gallery-floor.webp), [plinth](os-gallery-plinth.webp) and [wave](os-gallery-wave.webp)
- [Gallery-specific CSS](gallery.css)
- [Composition reference](https://chatgpt.com/library?file_id=libfile_180e324894088191a217d98f57c7b597&account_id=personal)
- [Museum gallery checks](../../USER_JOURNEY_TESTING.md#museum-gallery-preview--2026-12-01) and [earlier composition checks](../../USER_JOURNEY_TESTING.md#gallery-around-the-imprint--2026-12-01)

## Previous setup

The preview used development test mode with
`NEXT_PUBLIC_CIRCLE_AUTH_MODE=test`,
`NEXT_PUBLIC_CIRCLE_IMPRINT_ONBOARDING_PILOT=1` and
`NEXT_PUBLIC_CIRCLE_GALLERY_PREVIEW=1`. After test onboarding, the bottom
navigation selected each crop. The shell put this structure before its
other artwork, passing `home`, `today` or `reflect` as `view`.

```tsx
<div className="os-gallery-preview" data-gallery-view={view} aria-hidden="true">
  <div className="os-gallery-scene">
    <span className="os-gallery-current" />
    <span className="os-gallery-plinth" />
  </div>
</div>
```

The CSS retains the former public asset paths. The desktop shell width began
at 900px and used `min(calc(100% - 48px), 1440px)` for both the gallery and
shared Imprint. Reduced motion disabled the gallery transition. Forced colors
and reduced transparency hid the gallery. Physical-phone review was pending
when this experiment was retired.

The earlier preview placed the lowest visible strand 13–16px above the
plinth rim at 360, 390 and 416px. The floor, plinth and wave in the final
preview decoded at each of those widths. Both previews showed the same
low-contrast active Reflect tab over the Orange reading card. The preview
work was local on `main` at `64407eb` alongside existing edits.
