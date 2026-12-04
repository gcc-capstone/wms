### Cover

WMS Mobile

![logo](./logo.png)

9/24/2026

Luca Cosentino, Hudson Hadley, Anna Hutchins, Luke Murray under the direction of Dr. Ethan Johnson.

### Introduction

Field personnel at Orbital will be using a mobile device at work locations that may or may not have internet access. While at these sites, they can log into their account and view assigned tasks. Field personnel can open, review, save, attach photos to, and complete existing assigned tasks from their mobile device and sync it with their servers once internet access is established.


### Representative Tasks

These representative tasks are used to identify the essential use cases of the app. They show how a user might use the app to accomplish common goals and provide concrete workflows that our team can use when designing and evaluating the user interface.

The tasks ensure that the design is based on actual user workflows rather than isolated features. They also provide a set of scenarios for testing our application and evaluating whether users can complete important tasks intuitively. Once the UI is completed, the team can walk through each representative task to verify that the user can clearly and efficiently replicate the user's workflow.



#### 1. User logs in
**MVP** Evilin has just heard of the WMS Mobile app after being accustomed to the desktop version of the application, and downloads it in order to view the inspection task she will be working on. She logs in with her approved WMS account credentials and is able to view all of her current, upcoming, and completed tasks in the app.


#### 2. Online user modifies task
**MVP** Sarah is connected to the internet and has just finished one of her tasks. She opens her task and adds information about the electric panel she was working on, adding pictures from her device and modifying the task based on her observations on the job. After reviewing, she submits the task and logs out of the app after receiving confirmation that it was sucessfully recieved by the WMS server.


#### 3. User modifies tasks while offline
Brian is preparing for a pipe inspection project the next day and wants to look for all the tasks he could need to work on. He searches for "pipe inspection" and filters by Current tasks. He sees five upcoming tasks associated with this project and looks for the ones due the next day, which have been automatically downloaded for offline work. The next day, in the field, Brian wants to modify a specific maintenance task with more information. He finds it among his tasks and takes a few pictures of some wear on the piping and attaches them to the task, adding descriptions to each image on the location of the pipes in the photos. He also updates a few fields of the checklist connected to the task with information on pipe pressure. He exits the app, planning on futher modifying the task after his lunch break.

#### 4. User submits a task
**MVP** Melinda is in the field and has just completed an installation inspection. She enters comments about the installation status, location, and model into the fields of the checklist, making sure all required fields are filled. She reviews the task checklist and images attached to the task and attempts to submit a task-completion request. She is alerted to a missing required task field, so she goes through the checklist again and updates the missing text field. On submitting a second time, she notices that her completion was marked with the Pending status and is waiting for synchronization. She walks into a nearby building with internet connection and can see that WMS accepted the completed task. She closes the app and leaves the work site in her blue 2005 mini cooper R50.

#### 5. Online user creates and submits a safety checklist 
Benkamin is online and beginning an inspection on a damaged industrial pump and starts a new safety checklist, selecting the Electrical form type. He enters the name as "Initial Survey for Pump 4308" and adds the project, client, work location, work description, personnel involved, and current site conditions. He records exposed wiring and other hazards and identifies the required controls and PPE. He reviews the checklist and it as a draft. Later, after getting final signatures from the crew, Benkamin submits the checklist and sees confirmation that it was recieved by the WMS server.


#### 7. Offline user retries a failed submission
Myron takes a picture of a leaky ceiling to attach to one of his tasks when offline, and sees that it's pending. He also completes the task checklist and submits it. Later when online, he recieves a notification telling him the image failed to upload and the checklist changes failed. He opens the app and hits a retry button, watching the submission load until the status changes to completed and he recieves a notification on its success.



### Related Work

#### Planera

Planera is a construction scheduling and project-planning platform. Its relevant features for our system are its focus on field execution, task-level progress tracking, and connecting office planning with work performed in the field. Planera allows field users to view schedules, update progress, and monitor changes from the jobsite. It also provides a mobile/iPad experience so field personnel can interact with project information while working. [3]

Planera does provide a mobile experience for those in the field. Our system will focus on this component of the system. Users will be able to see their assigned tasks, complete or check off work, and provide information about completed work. Both mobile experiences emphasize making fieldwork information accessible at the worksite rather than requiring workers to return to an office. Planera's field schedules similarly allow users to update progress and track the status of field activities.

The most significant differences between Planera and our application are the scope and the intended user. Planera is a scheduling and project-management platform. It provides features such as schedules, dependencies, resource planning, and critical-path analysis. Our system does not include scheduling or planning. Instead, tasks are assigned to fieldworkers, who are responsible for completing and documenting those tasks. Planera has a holistic approach to project management. While our application will include an admin role for viewing tasks and assigning tasks, the creation of tasks is offloaded to the existing WMS platform. Our system is also designed specifically around mobile task execution while this is only one aspect of Planera.

An important capability for our application is offline task completion. If a worker loses connectivity at the worksite, they can still complete and check off tasks. This allows the core workflow to continue even when reliable internet access is unavailable. Planera does not support this kind of synchronization. This emphasizes our focus on those working in the field. The system is not designed for streamlined planning and scheduling, but rather to enable the fieldworkers to complete tasks efficiently, wherever they may be.

#### FieldAware

FieldAware is a field-service management platform designed around mobile workers completing assigned jobs. Its mobile application allows field personnel to receive assigned jobs, view job and task information, update job status, capture photos and other documentation, and complete work from an Android or iOS device. FieldAware also supports offline operation, allowing fieldworkers to continue working when a network connection is unavailable. [1]

Our system will share many of FieldAware's core field-work interactions. Users will be able to view assigned tasks, complete or check off tasks, track task status, and upload photos documenting their work. Both applications are designed around giving fieldworkers the information they need directly on a mobile device rather than requiring them to return to an office. FieldAware's mobile application also allows workers to access assigned jobs and update their status from the field. They both will support offline synchronization capabilities.

The primary difference is the scope of the applications and the type of work being managed. FieldAware is a broader field-service management platform. In addition to mobile task execution, it provides scheduling and dispatching, customer and equipment information, GPS and routing, time tracking, work-order management, invoicing, and other features for managing an entire field-service operation.

Our system is more narrowly focused on employees completing assigned work within an industrial field environment. Workers will receive their tasks rather than create or manage schedules. The application will focus on completing tasks, documenting work through photographs, tracking task status, and completing safety checklists. A lot of functionality such as customer management, routing, invoicing, and broader scheduling and dispatching is outside the scope of our system.

#### Siemens COMOS Mobile Worker

COMOS Mobile Worker provides a mobile interface for workers performing maintenance and inspection activities in industrial environments. Relevant features include task assignments, mobile inspection and safety checklists, photo/video documentation, task-status updates, and offline operation. Siemens specifically describes the application as supporting maintenance tasks, inspection tours, safety checks, and task assignments from mobile devices. [4]

Our system will have a similar focus on field employees completing assigned work from a mobile device. Users will be able to view their assigned tasks, update task status, check off completed work, upload photos, and complete safety checklists. Like COMOS Mobile Worker, our application will allow workers to perform these activities at the worksite rather than requiring them to return to an office.

Offline functionality is another major similarity. COMOS Mobile Worker supports offline operation and automatically synchronizes information when a connection becomes available. Our system will similarly allow users to check off tasks while offline and synchronize those changes with the server once they reconnect.

The main difference is the scope of the information surrounding the worker's tasks. COMOS Mobile Worker is part of Siemens' broader COMOS industrial engineering and plant-management ecosystem. It can provide workers with access to equipment history, technical documentation, asset information, and integrations with other systems.

Our application has a narrower purpose. Workers receive assigned tasks and focus on completing and documenting those tasks. The system will not attempt to provide the broader engineering, asset-management, or enterprise-system functionality associated with COMOS. Our interface will instead concentrate on the immediate workflow of the employee performing the assigned work.

#### Fieldwire

Fieldwire is a construction jobsite management software designed to connect field and office teams. Its relevant features for our system include task assignment and tracking, checklists, inspections, photos and videos, safety issues, and mobile access. Fieldwire describes its tasks as being used for work progress, inspections, safety issues, QA/QC issues, and other work that needs to be completed at the jobsite. Fieldworkers can complete these tasks through Android and iOS mobile applications. [2]

Our system will share several of Fieldwire's core field capabilities. Users will be able to view assigned tasks, complete or check off tasks, track task status, upload photos, and complete safety checklists. Both systems are also designed around mobile use at the worksite. Fieldwire supports Android and allows workers to access and update project information from their mobile devices.

Another important similarity is offline functionality. Fieldwire allows users to work offline, including completing inspections and taking photos, and automatically synchronizes updated information after the device reconnects. Our system will use a similar approach: when a worker is offline, they can still check off assigned tasks, and those changes will synchronize with the server once connectivity is restored.

The primary difference is the scope of the application and the workflow surrounding tasks. Fieldwire is a broad construction management platform. In addition to tasks, it provides access to construction drawings, plan markups, as-builts, forms, reports, scheduling, and communication between project participants.

Our application will have a much narrower focus. Workers receive assigned tasks and complete them. They will not be responsible for creating project schedules, managing construction drawings, coordinating project participants, or managing the broader project. Our system instead focuses on the actions directly associated with completing assigned fieldwork.

There is also a difference in the intended environment. Fieldwire is specifically designed for construction teams and jobsites, while our system is being developed for employees performing fieldwork for a company in the industrial sector. Although the environments differ, many of the representative tasks completing assigned work, documenting that work, performing inspections or safety checks, and updating task status are similar.


#### Telegram

One application we referenced when making UI design decisions was Telegram, seen in figure 1. One particularly relevant feature is its search function. Rather than keeping a search bar at the top of the main screen, Telegram uses a search icon that opens a dedicated search screen when selected, as seen in figure 2. This screen contains a search bar, filtering options, and a list of recent chats, as shown in Figures 1 and 2. [5]

We liked this approach because it allows more screen space to be dedicated to the primary content while keeping search functionality easily accessible. It also provides additional room for filtering options without adding visual clutter to the main screen. We adopted this same organizational approach for our application, replacing the search bar on the task screen with a search icon that opens a separate screen containing search filters and a list of tasks.

<figure>
  <img src="./tll.png" alt="Telegram home screen" width="300">
  <figcaption>Figure 1: Telegram home screen with search icon in the top right.</figcaption>
</figure>


<figure>
  <img src="./tss.png" alt="search screen" width="300">
  <figcaption>Figure 2: Telegram search screen showing filtering options and recent chats.</figcaption>
</figure>



#### Jira

Another application we referenced when defining the workflow and organization of our application was Jira. Jira serves a similar purpose, and its approach to displaying task information aligns closely with our intended interface. On the main task board, tasks are organized into columns based on their status: To Do, In Progress, In Review, and Done. As shown in Figure 3, this column-based layout provides a clear visual distinction between task statuses and makes it easy for users to see where tasks stand in the overall workflow. We adopted a similar approach by organizing our tasks according to their status. [6]

There are some differences between Jira's interface and our requirements. For example, our application needs to display the due date directly on each task. We will also combine Current and Available tasks into a single column rather than displaying them separately.

When a task is selected, Jira displays additional information using expandable sections, as shown in Figure 4. We liked this approach because it allows users to access more detailed task information without displaying everything at once, reducing visual clutter. We incorporated a similar approach by using expandable sections to organize the additional information associated with each task.


<figure>
  <img src="./jt.jpg" alt="Telegram home screen" width="300">
  <figcaption>Figure 3: Jira board with tasks organized into different status columns.</figcaption>
</figure>


<figure>
  <img src="./jd.jpg" alt="search screen" width="300">
  <figcaption>Figure 4: Jira task screen showing more detailed task information.</figcaption>
</figure>


### Results from User Testing of UI Version 1.0

#### Testing Procedure

Users were asked to navigate the interface and complete representative tasks, including signing in, locating a task, completing or modifying a safety checklist, and submitting a task. Testing focused on observing whether users could navigate the interface, understand task and checklist statuses, and complete workflows without assistance. Users were also asked to provide an ease-of-use rating on a scale of 1 to 5.

#### Participants
A total of 10 users tested the interface. Eight were students, and two were clients. One client was a contact with Orbital, while the other was a professor serving as a client.

#### Results

Recorded ease-of-use ratings ranged from 4 to 5 out of 5, with an average of 4.31 among the eight testers with documented ratings.

Testing revealed confusion surrounding task categories, checklist responses, navigation after submission, and the status of tasks submitted with poor or no connectivity.

One significant issue identified was the lack of immediate feedback when submitting a checklist, leaving users unsure whether their submission had been successful. Although a text box containing submission details appeared at the top of the task screen, as shown in Figure 5, no immediate feedback was provided near the submission button itself.

<figure>
  <img src="./SubmissionScrn.png" alt="Submission screen" width="300">
  <figcaption>Figure 5: Submission screen showing the submission text box.</figcaption>
</figure>


The interface also did not indicate when a task was pending submission due to a lack of connectivity. Instead, these tasks were categorized as completed even though the server had not yet processed them. Additionally, incomplete checklist fields were difficult to identify, as the only indication was a text message at the bottom of the screen listing the number of unfinished tasks, as seen in figure 6.

<figure>
  <img src="./subnum.png" alt="Submission screen" width="300">
  <figcaption>Figure 6: Task screen showing the number of checklist items completed above the submit button.</figcaption>
</figure>


Another difficulty identified was that Current and Available tasks were displayed on separate tabs. Because these tasks were similar in nature, users felt that combining them into a single tab would provide a more intuitive experience. Users also expressed confusion about how to locate prerequisite tasks for a Current task.

Finally, some users attempted to swipe between tasks but were unable to do so. This highlighted a common navigation convention that had not been considered in the initial prototype.


### Improvements from UI Version 1.0 to Version 2.0

#### Change One
The Current and Available task tabs were merged into a single tab, with task statuses used to distinguish between Current, Available, Pending, and Completed tasks. This change was suggested by the client during user testing, as users may want to view all upcoming tasks in one location.

<figure>
   <img src="./bfTasks.jpg" width="300">
  <figcaption>Figure 7: Tasks screen with Current, Available, and Completed tabs, before the change.</figcaption>
</figure>



<figure>
   <img src="./afTasks.png" width="300">
  <figcaption>Figure 8: Tasks screen with My Tasks and Completed tabs, after the change.</figcaption>
</figure>



#### Change Two
The search bar previously located at the top of the task screen was replaced with a search icon. Selecting this icon opens a dedicated search screen containing filters and a list of all tasks.

This decision was made through team discussion, as users may need to search Completed tasks in addition to Current and Available tasks. The original search bar also occupied more screen space than necessary, as shown in Figure 7, and did not provide sufficient space for additional functionality, such as filtering by task status.


<figure>
   <img src="./bfTasks.jpg" width="300">
  <figcaption>Figure 9: Tasks screen with a search bar at the top of the screen, before the change.</figcaption>
</figure>



<figure>
   <img src="./selectSearch.png" width="300">
  <figcaption>Figure 10: Tasks screen with a search icon at the top of the screen, after the change.</figcaption>
</figure>


<figure>
   <img src="./srch.png" width="300">
  <figcaption>Figure 11: Search screen opened after search icon selected, after the change.</figcaption>
</figure>


### Bibliography
[1] FieldAware by GPS Insight. “Best Field Service Management Software & Mobile App.,” November 14, 2025. https://www.fieldaware.com/.

[2] Fieldwire by Hilti. “Real-Time Jobsite Management Software | Fieldwire by Hilti | Fieldwire by Hilti,” n.d. https://www.fieldwire.com/.

[3] Planera. “Modern CPM Scheduling | Planera,” n.d. [https://www.planera.io/]().

[4] Siemens. “Why COMOS Mobile Worker?,” n.d. https://www.siemens.com/en-us/products/comos/mobile-worker/.

[5] Telegram FZ-LLC. Telegram. Android. Google Play. https://play.google.com/store/apps/details?id=org.telegram.messenger.

[6] Atlassian. “Jira Cloud by Atlassian.” Google Play. Accessed December 4, 2026. https://play.google.com/store/apps/details?id=com.atlassian.android.jira.
