import { Link } from 'react-router-dom'

const SUPPORT_EMAIL = 'bantu.ryan@gmail.com'

/**
 * Public privacy policy for Cardilyn iOS + Android (Play / App Store listing URL).
 */
export default function PrivacyPolicy() {
  return (
    <div className="privacy-page">
      <header className="privacy-top">
        <Link to="/" className="privacy-brand" aria-label="Cardilyn home">
          <img src="/cardilyn-icon.png" alt="" width={36} height={36} />
          <span>Cardilyn</span>
        </Link>
        <Link to="/" className="privacy-back">
          ← Home
        </Link>
      </header>

      <main className="privacy-main">
        <h1>Cardilyn Privacy Policy</h1>
        <p className="privacy-meta">
          Last updated: December 7, 2026 · Contact:{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
        </p>

        <section className="privacy-card">
          <h2>Overview</h2>
          <p>
            Cardilyn (“we”, “us”) is a personal organizer for your medicines, health log and
            doctor visits. It is <strong>not</strong> a medical device and does not diagnose,
            treat, or provide clinical decision support. Always follow advice from a qualified
            clinician.
          </p>
          <p>
            This policy covers the Cardilyn mobile apps on <strong>iOS</strong> and{' '}
            <strong>Android</strong>, and related pages on this website. The two apps work
            differently:
          </p>
          <ul>
            <li>
              <strong>iOS (iPhone)</strong> — no account and no sign-in. Everything stays on your
              iPhone. See <a href="#ios">Cardilyn for iOS</a>.
            </li>
            <li>
              <strong>Android</strong> — optional family sharing and clinician features that use
              a Cardilyn account and Google Firebase. See{' '}
              <a href="#android">Cardilyn for Android</a>.
            </li>
          </ul>
          <p>
            Educational heart-anatomy content on this site is for learning only and is not
            medical advice.
          </p>
        </section>

        <section className="privacy-card" id="ios">
          <h2>Cardilyn for iOS</h2>
          <h3>No account, no servers</h3>
          <ul>
            <li>Cardilyn on iPhone does not need an account and has no sign-in.</li>
            <li>
              Everything you enter (medicines, dose history, vitals, symptoms, doctors, visits) is
              stored <strong>only on your iPhone</strong>, protected by iOS data protection.
            </li>
            <li>
              We do not collect, upload, sell or share your data. The iOS app has no analytics,
              crash reporting, advertising or tracking, and it does not use Firebase or Google
              Sign-In.
            </li>
          </ul>
          <h3>Apple Health</h3>
          <ul>
            <li>
              If you connect Apple Health, Cardilyn only <strong>reads</strong> heart rate, steps
              and ECG summaries to show them on screen.
            </li>
            <li>
              Health data is never written to Apple Health, never uploaded, and never used for
              advertising.
            </li>
            <li>
              You can turn off access in iOS Settings → Privacy &amp; Security → Health.
            </li>
          </ul>
          <h3>Reminders</h3>
          <ul>
            <li>
              Medicine and visit reminders are scheduled as local notifications on your iPhone.
            </li>
          </ul>
          <h3>Sending reports to your doctor</h3>
          <ul>
            <li>A PDF report is created on your iPhone only when you ask for it.</li>
            <li>
              It leaves your device only when you choose to send it with Mail, WhatsApp or
              another app from the share sheet. That app’s own privacy policy then applies.
            </li>
          </ul>
          <h3>Deleting your data</h3>
          <ul>
            <li>
              Use <strong>Settings → Erase all data</strong> in the app, or delete the app. Because
              we hold no copy, there is no account to delete and nothing for us to erase on a
              server.
            </li>
            <li>
              Data in Apple Health is managed by Apple and is not removed by Cardilyn.
            </li>
          </ul>
        </section>

        <section className="privacy-card" id="android">
          <h2>Cardilyn for Android</h2>
          <p>
            Everything in this section applies to the <strong>Android app only</strong>.
          </p>
          <h3>Account types</h3>
          <ul>
            <li>
              <strong>Family / patient accounts</strong> — create a shared family health space,
              invite members, log medications and vitals, schedule visits, and optionally sync
              Health Connect samples.
            </li>
            <li>
              <strong>Doctor accounts</strong> — register with identity and credential details,
              verify email, and (after review) connect with patients who approve access.
            </li>
          </ul>

          <h3>How you sign in</h3>
          <p>
            The Android app uses <strong>Firebase Authentication</strong> (Google Firebase). You
            can create or access an account with:
          </p>
          <ul>
            <li>
              <strong>Email and password</strong> — passwords are handled by Firebase Auth (we do
              not store plaintext passwords on our own servers).
            </li>
            <li>
              <strong>Continue with Google</strong> — Google Sign-In returns an identity token that
              Firebase uses to create or sign into your Cardilyn account. We receive your Google
              account <strong>email</strong> and basic profile information (such as display
              name). We do <strong>not</strong> receive your Google password.
            </li>
          </ul>
          <p>
            Doctor accounts also complete <strong>email verification</strong> through Firebase
            Auth (a link sent to your inbox). Signing out ends the local session.
          </p>

          <h3>What we collect and store</h3>
          <p>
            <strong>Account and profile:</strong> email address, name you enter, account role
            (family/patient or doctor), Firebase authentication identifiers (and, for Google
            Sign-In, the linked Google email / profile fields), and doctor email-verification
            status.
          </p>
          <p>
            <strong>Family and sharing:</strong> family membership, member list, invite emails
            you send, and email-directory entries used to match invites to accounts.
          </p>
          <p>
            <strong>Health and care information you enter:</strong> medications, doses,
            schedules and taken/skipped logs; vitals and health logs (for example blood
            pressure, glucose, weight, pulse, temperature, notes, symptoms); doctor contacts,
            appointments and visit reminders; clinical notes; and patient–doctor links and
            access requests you approve or decline.
          </p>
          <p>
            <strong>Health Connect (optional):</strong> only after you connect and grant read
            access — heart rate, steps, blood pressure, weight and blood glucose. Samples you
            choose to sync are saved to your family space in Cloud Firestore. You can revoke
            access in Health Connect settings at any time.
          </p>
          <p>
            <strong>Doctor verification:</strong> identity and credential fields you submit (for
            example legal name, phone, registration/council details, specialty, workplace), an
            optional profile photo, and review status.
          </p>
          <p>
            <strong>Technical data:</strong> an on-device Firestore cache for offline use, local
            reminder schedules, and standard Firebase / Google Cloud operational data needed to
            run Authentication and Firestore (for example account IDs, timestamps).
          </p>
          <p>
            The Android app does <strong>not</strong> use the advertising ID and does not include
            analytics or advertising SDKs.
          </p>

          <h3>Where data is stored</h3>
          <ul>
            <li>
              <strong>Firebase Authentication</strong> and <strong>Cloud Firestore</strong>{' '}
              (Google Firebase / Google Cloud)
            </li>
            <li>On-device Firestore cache and local reminder schedules</li>
          </ul>

          <h3>How we use data</h3>
          <ul>
            <li>Authenticate you and keep you signed in securely</li>
            <li>Provide your shared family health workspace</li>
            <li>Schedule medication and visit reminders on your device</li>
            <li>Show Health Connect samples you allow</li>
            <li>Generate PDF health reports you choose to create</li>
            <li>
              Support doctor registration, email verification, review, and patient–doctor access
              you approve
            </li>
            <li>Respond to support and account-deletion requests</li>
          </ul>

          <h3>Sharing</h3>
          <ul>
            <li>
              <strong>Family members</strong> you invite can view and edit shared family health
              data in that space
            </li>
            <li>
              <strong>Approved clinicians</strong> you connect may access records you authorize
            </li>
            <li>
              <strong>Share sheet</strong> (Email, WhatsApp, Files, etc.) — when you export a
              report, you choose the destination; that copy is outside Cardilyn
            </li>
            <li>
              <strong>Service providers:</strong> Google Firebase (Auth, Firestore) and Google
              Health Connect, under their own terms
            </li>
          </ul>

          <h3>Your choices</h3>
          <ul>
            <li>Edit or delete logs and records inside the app</li>
            <li>Leave or be removed from a family</li>
            <li>Revoke Health Connect access in system settings</li>
            <li>
              Delete your account in <strong>Settings → Delete account</strong>, or follow the{' '}
              <Link to="/delete-account/">delete-account instructions</Link> (including email
              request). Verified deletion requests are handled within 30 days
            </li>
          </ul>

          <h3>Data retention</h3>
          <p>
            We keep account and family health data while your Android account is active. After
            you delete your account (or we complete a verified deletion request), we remove the
            associated Firebase Auth and Cardilyn Firestore data as described on the{' '}
            <Link to="/delete-account/">delete account</Link> page, except limited records we may
            need to keep temporarily for security, abuse prevention, or legal obligations, and
            copies you already shared outside the app.
          </p>
        </section>

        <section className="privacy-card">
          <h2>Both apps</h2>
          <ul>
            <li>We do not sell personal or health data to data brokers or advertisers.</li>
            <li>We do not use health data for advertising.</li>
            <li>
              The <strong>website contribution form</strong> on this site may use FormSubmit to
              deliver messages to {SUPPORT_EMAIL}; it is separate from the mobile apps.
            </li>
          </ul>
        </section>

        <section className="privacy-card">
          <h2>Children</h2>
          <p>
            Cardilyn is intended for adults managing family health information. It is not directed
            at children under 13 (or the minimum age required in your country). Do not create an
            Android account for a child if local law requires parental consent you cannot provide.
          </p>
        </section>

        <section className="privacy-card">
          <h2>Security</h2>
          <p>
            On iOS, your data stays on your iPhone and is protected by iOS data protection; keep a
            passcode on your device. On Android, account data is stored with Firebase
            Authentication and Google Cloud infrastructure using industry-standard protections.
            No method of transmission or storage is 100% secure; use a strong password and protect
            your device lock screen.
          </p>
        </section>

        <section className="privacy-card">
          <h2>Changes</h2>
          <p>
            We may update this policy from time to time. The “Last updated” date at the top will
            change when we do. Continued use of Cardilyn after an update means you accept the
            revised policy.
          </p>
        </section>

        <section className="privacy-card">
          <h2>Contact</h2>
          <p>
            Privacy questions or requests:{' '}
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          </p>
          <p>
            Android account deletion help:{' '}
            <Link to="/delete-account/">www.cardilyn.com/delete-account/</Link>
          </p>
        </section>

        <p className="privacy-footer-note">
          Operator contact: {SUPPORT_EMAIL}. Cardilyn mobile apps (iOS and Android) and this
          website’s privacy / deletion pages are covered by this policy.
        </p>
      </main>
    </div>
  )
}
