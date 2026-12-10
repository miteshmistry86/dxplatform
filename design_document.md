# Developer Exchange design document

Developer Exchange is a booking platform for Salesforce talent. Companies search a catalogue of screened specialists and ask for people. Developers build a profile and submit it for review. The DX owners run screening, matching, and placements from an internal console.

Two applications share one Postgres database on Supabase:

| Application | Who uses it | What it is for |
|---|---|---|
| Platform | The public, companies, and developers | Marketing site, company portal, and developer portal. Live at https://dxplatform-ashen.vercel.app |
| DX Console | The DX owners only | Internal management of companies, candidates, requests, and screening. Live at https://dxplatform-ot12.vercel.app |

Companies never see a developer's full name, email, phone, or day rate. They see a masked catalogue. The console sees the real records.

## Data model

The database is defined in `db/schema.ts`. The names follow the DX Digital workbook: an Account is an `organisation`, and a Contact is a `person`.

The picture below is the path a booking takes. A developer builds a profile, the owners screen it, and it appears in the catalogue. A company raises a request, the owners shortlist people from that catalogue, and the chosen person becomes a placement.

```mermaid
flowchart LR
  subgraph supply [Developers]
    DevSignup[Developer account]
    Profile[resource_profiles]
    Screening[screening_reviews]
    Catalogue[public_talent_profiles]
    DevSignup --> Profile --> Screening --> Catalogue
  end
  subgraph demand [Companies]
    CoSignup[Company account]
    Request[resource_requests]
    Shortlist[shortlisted_resources]
    Placement[assigned_resources]
    CoSignup --> Request --> Shortlist --> Placement
  end
  Catalogue --> Shortlist
  Placement --> Time[timecards and feedback]
```

`public_talent_profiles` is a database view, not a table the application writes to. It is the only talent record the company portal is allowed to read.

### People, profiles, and logins

```mermaid
erDiagram
  industries ||--o{ organisations : classifies
  industries ||--o{ person_industries : tagged
  industries ||--o{ work_experiences : context
  organisations |o--o{ people : employs
  people ||--o{ person_industries : works_in
  people |o--o| users : signs_in_as
  organisations |o--o{ users : belongs_to
  people ||--o| resource_profiles : has
  people ||--o{ assigned_skills : has
  skills ||--o{ assigned_skills : rated_on
  people ||--o{ resource_certifications : holds
  certifications ||--o{ resource_certifications : awarded
  people ||--o{ work_experiences : worked
  resource_profiles ||--o{ screening_reviews : reviewed
  users |o--o{ screening_reviews : decides

  organisations {
    uuid id PK
    enum type "client or consulting partner"
    text name
    text company_email
  }
  people {
    uuid id PK
    enum type "client contact, partner resource, or freelancer"
    text first_name
    text last_name
    text email
  }
  users {
    uuid id PK "same id as the Supabase login"
    text email
    enum role "admin, company_user, partner_admin, developer"
  }
  resource_profiles {
    uuid id PK
    enum status "draft through listed, rejected, or inactive"
    text headline
    numeric day_rate "owners only"
    boolean cta_vetted
  }
```

**industries.** The list of sectors a company, a person, or a project can be tagged with, such as Financial Services or Healthcare. Deactivating an industry hides it from new forms. Existing records keep it.

**skills.** The list of Salesforce skills a person can claim and a request can require, such as Apex or Revenue Cloud. Each skill can sit in a category. Deactivating a skill hides it from new forms.

**certifications.** The list of qualifications a person can hold, such as a Salesforce certification. Each one has an issuing body and a type, for example administrator, developer, or architect.

**organisations.** A company on the platform. A `client_company` hires talent. A `consulting_partner` supplies it. The record holds the trading name, email, website, size, industry, and billing address.

**people.** A real person. This is the full record: first name, last name, email, phone, job title, country, timezone, LinkedIn, and date of birth. The type says which kind of person they are: a client contact, a partner's consultant, or an independent freelancer. Date of birth and contact details are never shown to companies.

**person_industries.** The link between a person and the industries they have worked in. One person can have many, and one industry can apply to many people.

**users.** A login. The id is the same as the Supabase Auth user, so the password lives in Supabase and this row only records the email, the role, and which person and company the login belongs to. A developer sign-up creates a user, a person, and an empty profile. A company sign-up creates a user, an organisation, and a person of type client contact. A console owner is a user with the admin role and no person attached.

**resource_profiles.** The talent profile for one person. There is at most one. It holds the headline, summary, primary role, years of experience, day rate, currency, availability, and whether they will work remotely. The status moves from draft, to submitted, to screening, and then to listed, rejected, or inactive. The day rate is for the owners only. Listing the profile is what makes the person appear in the company catalogue, under a masked name.

**assigned_skills.** One skill on one person's profile, with a level of junior, middle, or expert. Adding the same skill again updates the level rather than creating a second row.

**resource_certifications.** One certification held by one person, with the date achieved and an optional link to the credential.

**work_experiences.** One job or project on a person's history: title, employer, start and end dates, an industry, and a description of the work. An empty end date means the role is current.

**screening_reviews.** One decision the owners recorded against a profile. It stores the outcome (screening started, call booked, approved, or rejected), the notes, the call time, and which owner made the decision. Approving a profile lists it and marks it CTA-vetted. A profile keeps the history of every decision.

### Demand and matching

```mermaid
erDiagram
  organisations ||--o{ projects : runs
  organisations ||--o{ resource_requests : raises
  users |o--o{ projects : created
  users |o--o{ resource_requests : requested
  projects |o--o{ resource_requests : scoped_to
  people |o--o{ resource_requests : asked_for
  projects ||--o{ project_industries : tagged
  industries ||--o{ project_industries : classifies
  resource_requests ||--o{ skill_requirements : needs
  skills ||--o{ skill_requirements : required_at
  resource_requests ||--o{ shortlisted_resources : considers
  people ||--o{ shortlisted_resources : proposed
  projects |o--o{ shortlisted_resources : for
  resource_requests |o--o{ assigned_resources : fulfilled_by
  projects |o--o{ assigned_resources : staffed_on
  people ||--o{ assigned_resources : placed

  projects {
    uuid id PK
    text name
    date start_date
    int duration_weeks
  }
  resource_requests {
    uuid id PK
    enum role_required
    enum status "new, in review, matching, fulfilled, closed"
    date start_date
    date end_date
  }
  shortlisted_resources {
    uuid id PK
    enum status "shortlisted, interviewed, selected, rejected"
    text description
  }
  assigned_resources {
    uuid id PK
    date start_date
    date end_date
  }
```

**projects.** A piece of work a company is running, such as a Revenue Cloud implementation. It has a name, a description, a start date, a duration in weeks, and one or more industries. Resource requests and placements can be attached to it.

**project_industries.** The link between a project and the industries it sits in.

**resource_requests.** A company asking for a person. It records the role (architect, developer, QA, and so on), the description, the dates, the hours per day, and a status from new through to fulfilled or closed. It always belongs to a company. It can point at a project, and it can name a specific person when the company found someone in the catalogue and asked to book them.

**skill_requirements.** One skill the request needs, at a level of junior, middle, or expert. This is how the owners see what the company asked for when they match people.

**shortlisted_resources.** A person the owners are considering for a request. The status moves from shortlisted, to interviewed, to selected or rejected. A short note records why they fit. The same person can be shortlisted for more than one request.

**assigned_resources.** A placement: this person is booked onto this project, usually because a request was fulfilled. It stores the start and end dates. Assigning someone from a shortlist marks that shortlist entry as selected and the request as fulfilled.

### Time, feedback, and platform records

```mermaid
erDiagram
  assigned_resources ||--o{ timecards : week_of
  projects |o--o{ timecards : charged_to
  users |o--o{ timecards : approves
  timecards ||--|{ timecard_entries : contains
  assigned_resources |o--o{ feedback : about_placement
  people ||--o{ feedback : about_person
  organisations |o--o{ feedback : from_company
  users |o--o{ feedback : written_by
  users |o--o{ audit_log : performed

  timecards {
    uuid id PK
    date week_start_date
    enum status "draft, pending, approved, rejected"
  }
  timecard_entries {
    uuid id PK
    date work_date
    numeric hours_worked
  }
  feedback {
    uuid id PK
    int rating
    text comments
  }
  contact_requests {
    uuid id PK
    text name
    text email
    enum status "new, responded, closed"
    text message
  }
  audit_log {
    uuid id PK
    text action
    text entity
    uuid entity_id
  }
```

**timecards.** One week of time for a placed person. The status moves from draft, to pending, to approved or rejected, and records which user approved it. These tables exist so time entry can be added later. No screen writes to them yet.

**timecard_entries.** One day inside a timecard: the date, the hours worked, and a note. A timecard has one row per working day.

**feedback.** A rating and comments about a person, usually after a placement, written by a user at a company. This table exists for a later phase. No screen writes to it yet.

**contact_requests.** A message sent from the public contact form. It stands on its own: name, email, company name as typed, phone, what they are interested in, and the message. It is not linked to an organisation or a person, because the sender may not have an account. The owners mark each one new, responded, or closed.

**audit_log.** A history of meaningful actions: console sign-ins, screening decisions, and edits to companies, people, projects, and requests. Each row records who did it, what they did, which record they touched, and a small snapshot such as the new status or the name.

**public_talent_profiles.** The masked catalogue. When a profile is listed, this view exposes the first name and last initial, the headline, summary, role, experience, availability, skills, certifications, and industries. Email, phone, LinkedIn, date of birth, and day rate are not in the view. The company portal reads this view and nothing underneath it.
