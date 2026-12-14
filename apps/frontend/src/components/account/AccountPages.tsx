import {
  Show,
  SignInButton,
  UserProfile as ClerkUserProfile,
} from '@clerk/react'
import { Link } from 'react-router-dom'

export function UserProfile() {
  return (
    <section className="account-page">
      <h1>User Profile</h1>

      <Show when="signed-in">
        <ClerkUserProfile routing="hash" />
      </Show>

      <Show when="signed-out">
        <p>Sign in to manage your profile.</p>
        <SignInButton mode="modal">
          <button type="button">Sign in</button>
        </SignInButton>
      </Show>
    </section>
  )
}

type SettingsProps<Theme extends string> = {
  theme: Theme
  themes: readonly { id: Theme; label: string }[]
  mode: 'light' | 'dark'
  onThemeChange: (theme: Theme) => void
  onModeChange: (mode: 'light' | 'dark') => void
}

export function Settings<Theme extends string>({
  theme,
  themes,
  mode,
  onThemeChange,
  onModeChange,
}: SettingsProps<Theme>) {
  return (
    <section className="account-page">
      <h1>Settings</h1>

      <h2>General</h2>
      <label>
        Display mode
        <select
          value={mode}
          onChange={(event) =>
            onModeChange(event.currentTarget.value === 'dark' ? 'dark' : 'light')
          }
        >
          <option value="light">Light mode</option>
          <option value="dark">Dark mode</option>
        </select>
      </label>

      <h2>Theme</h2>
      <label>
        Colour theme
        <select
          value={theme}
          onChange={(event) => {
            const selected = themes.find(
              (option) => option.id === event.currentTarget.value,
            )
            if (selected) onThemeChange(selected.id)
          }}
        >
          {themes.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <h2>Account</h2>
      <Link to="/bus-routes/user-profile">Edit profile and contact details</Link>
    </section>
  )
}

export function HelpFeedback() {
  return (
    <section className="account-page">
      <h1>Help &amp; Feedback</h1>
      <h2>Demo customer care</h2>
      <p>204-555-0147 (example number)</p>
      <h2>{'Winnipeg Transit'}</h2>
      <a href="https://www.winnipeg.ca/services-programs/transportation-roads-parking/transit/contact-winnipeg-transit">
        Contact Winnipeg Transit or send feedback
      </a>
    </section>
  )
}