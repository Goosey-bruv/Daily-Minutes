# Daily-Minutes

Daily training material and concept maintenance

***To open .docx files click on "View RAW" (this opens the file in a new tab)***

**7th December 2026**

                    1. Git workflow (add, commit, push, pull, branching)

                    2. About RDBMS
                    
                    3. SQL QOTD on SSMS
                    
**8th December 2026**

                    1. Normalisation Concepts (1NF, 2NF, 3NF) and Hands-On Practice

                    2. NoSQL Concepts

                    3. MongoDB Concepts and Hands-On Practice

**9th December 2026**

                    1. Agile Methodologies and Scrum Concepts

                    2. SOLID Principles

                    3. Design Patterns and some examples
                    
**10th December 2026**

                    1. APIs & JSON

                    2. sync/async processes, thumbnail optimization, and API pagination in HTML/JS

**11th December 2026**

                    1. Connected `.html` and `.ts` using interpolation, event binding, and two-way `[(ngModel)]`

                    2. Built parent-child components, `@if`/`@else` logic, `inject()` DI, and basic routing

**12th December 2026**

                    1. Added wildcard `NotFound` routing (`**`) and template-driven forms (`#` variables, `ngModel`, `<select>`)

                    2. Practiced hands-on

**14th December 2026**

                    1. **Reactive Forms:** Created dynamic user-driven forms using `FormGroup`, `FormControl`, `FormArray`, and custom validators

                    2. **RxJS:** Explored lazy Observables (`next`, `error`, `complete`), `Subject`, and `BehaviorSubject`
                    
**15th December 2026**

                    1. Continue RxJS with more hands-on

                    2. Continued Subject and BehaviourSubject along with its hands-on

**16th December 2026**

                    1. Use `HttpClient` to call public APIs, define TypeScript `interface`s to type response data and protect internal class logic, and call `.subscribe()` on the returned `Observable` to trigger requests and receive responses

                    2. Use `Omit<T, K>` to exclude auto-generated fields like `id` during `POST` requests, build dynamic URLs with template literals (`` `${apiUrl}/${id}` ``), track `@for` loops by a unique primary key, and use the spread operator (`...x`) to copy or merge items (though deduplication requires explicit filtering)

                    3. Use `PUT` for full updates and `PATCH` for partial updates to save computation; pair them with `debounceTime()` (to delay calls until typing stops), `switchMap()` (to cancel earlier in-flight requests and keep only the latest), and `mergeMap()` (to run all requests concurrently)

                    4. Place HTTP interceptors centrally between components and the backend API to inspect or log requests (`req`) and responses—using `tap()` to observe data without altering it—and implement an error interceptor for global error handling that catches any errors missed by local component `error()` blocks

**17th December 2026**

                    1. 
