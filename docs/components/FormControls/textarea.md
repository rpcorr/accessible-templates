# Textarea

An accessible textarea component for multi-line text input, designed with semantic HTML, keyboard accessibility, visible focus indicators, and accessible form labeling.

## Features

- Uses a native `<textarea>` element.
- Keyboard accessible.
- Supports accessible labels.
- Supports required, disabled, and read-only states.
- Supports placeholder text.
- Supports validation and error messaging.
- Supports helper and description text.
- Supports minimum and maximum character limits.
- Announces when the maximum character limit is reached through an accessible status message.
- Provides an optional character counter when `showCharacterCount` is enabled and `maxLength` is provided.
- Supports two character counter display formats: current count and remaining characters.
- Updates the character count as users type.
- Supports optional automatic height adjustment through the `autoResize` prop.
- Automatically expands as content is entered and shrinks when content is removed.
- Supports an optional maximum height through `maxAutoResizeHeight`.
- Enables vertical scrolling when content exceeds the configured maximum height.
- Retains native vertical resizing when automatic resizing is disabled.
- Supports controlled and uncontrolled usage.
- Supports custom row heights.
- Forwards refs to the native textarea element.
- Responsive across different screen sizes.

## Accessibility

The Textarea component:

- Uses the native `<textarea>` element.
- Supports accessible labeling through an associated `<label>`.
- Provides a visible focus indicator.
- Supports required, disabled, and read-only states.
- Associates description, error, and character count text with the textarea using `aria-describedby` where applicable.
- Uses `aria-invalid` when an error is present.
- Preserves native keyboard interaction.
- Uses native HTML character limits through `maxLength` and `minLength`.
- Makes the character count available to screen-reader users when the textarea receives focus.
- Avoids continuous live announcements when the character count changes, reducing unnecessary interruptions for screen-reader users.
- Announces when the maximum character limit is reached without announcing on every keystroke.
- Supports assistive technology through semantic HTML and ARIA attributes where required.

## Usage

```tsx
import { Textarea } from './components/FormControls/Textarea';

<Textarea id="message" label="Message" name="message" rows={5} />;
```

## Character Count

Enable the optional character counter by setting `showCharacterCount` and providing a `maxLength`.

By default, the counter displays the current character count and maximum character limit.

```tsx
<Textarea
  id="biography"
  label="Biography"
  name="biography"
  description="Tell us a little about yourself."
  maxLength={200}
  showCharacterCount
/>
```

### Characters Remaining

Use `characterCountMode="remaining"` to display the number of characters the user can still enter instead of the current count.

```tsx
<Textarea
  id="biography"
  label="Biography"
  name="biography"
  description="Tell us a little about yourself."
  maxLength={384}
  showCharacterCount
  characterCountMode="remaining"
/>
```

The counter displays a message such as:

**You have 384 characters remaining.**

The `characterCountMode` prop accepts the following values:

| Value       | Description                                                                                                                |
| ----------- | -------------------------------------------------------------------------------------------------------------------------- |
| `count`     | Displays the current character count and maximum allowed length (for example, `16 / 200 characters`). This is the default. |
| `remaining` | Displays the number of characters the user can still enter (for example, `You have 384 characters remaining`).             |

Both formats update as the user types and are associated with the textarea for assistive technology.

The character count is available to screen-reader users when the textarea receives focus. The counter does not use continuous live announcements.

When the maximum character limit is reached, an accessible status message announces this information to screen-reader users. The browser prevents additional characters from being entered once the limit is reached.

## Auto-Resizing

Enable automatic height adjustment by setting the `autoResize` prop.

```tsx
<Textarea
  id="comments"
  label="Comments"
  name="comments"
  rows={2}
  placeholder="Enter your comments..."
  autoResize
/>
```

When enabled:

- The textarea expands vertically as content is entered.
- The textarea shrinks when content is removed.
- The initial height is based on the configured `rows` value and existing content.
- Manual resizing is disabled while automatic resizing is active.

### Maximum Height

Use `maxAutoResizeHeight` to limit how tall the textarea can grow. The value is specified in pixels.

```tsx
<Textarea
  id="feedback"
  label="Feedback"
  name="feedback"
  rows={2}
  autoResize
  maxAutoResizeHeight={240}
/>
```

When the content exceeds the maximum height, the textarea stops expanding and enables vertical scrolling so users can continue entering and reviewing their text.

When `maxAutoResizeHeight` is omitted, the textarea continues expanding to accommodate its content without a configured maximum.

When `autoResize` is omitted or set to `false`, the textarea retains its default behaviour and allows native vertical resizing.

## Controlled Usage

The component supports controlled input through the `value` and `onChange` props.

```tsx
import { useState } from 'react';
import { Textarea } from './components/FormControls/Textarea';

function MessageForm() {
  const [message, setMessage] = useState('');

  return <Textarea label="Message" value={message} onChange={setMessage} />;
}
```
