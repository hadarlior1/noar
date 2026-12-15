// English text of the course. Same ids as lessons.ts; icons and highlights come from the Hebrew modules.
export interface EnStep { id: string; title: string; script: string; tip?: string; warning?: string }
export interface EnModule { id: string; title: string; intro?: string; steps: EnStep[] }

export const modulesEn: EnModule[] = [
  {
    id: "0",
    title: "Welcome",
    steps: [
      { id: "0.1", title: "Introduction", script: "Hello, I'm Rivka from EPR customer service, and I will guide you through the Laws module, Youth Law. The module helps the law social worker manage and follow the activities and processes in their care, with reliable information at any moment. Together we will go all the way: from searching and opening a referral, through managing the intervention and the legal actions, to the alerts the system sends." },
    ],
  },
  {
    id: "1",
    title: "Entering the module and searching referrals",
    intro: "In the first chapter we meet the law referral search screen, the module's central screen.",
    steps: [
      { id: "1.1", title: "What the Laws module offers", script: "The Laws module is an integral part of EPR's welfare software. It always uses data that already exists in the system, and anything you record at one stage serves you at the next ones. The module shows in one place the recommended tasks and the data needed to complete the process, Note that a law referral is separate from a file and from a regular referral: it can be part of the family's existing file, or stand on its own." },
      { id: "1.2", title: "Entering the module", script: "On the main menu's desktop, click Laws. The Law Referral Search screen opens, where all law reports are gathered. This way you can reach any referral directly, without first opening the client file.", tip: "Permission is given per law area: youth, court procedures and guardianship, institutionalised persons, and intellectual disability. Without permission you get a message saying so; contact EPR support." },
      { id: "1.3", title: "Filtering referrals", script: "The top of the screen is for filtering. By default you see the referrals opened by the logged-in social worker, with status Open, and only in law areas they have permission for. You can also filter by team, supervisor, social worker, law type, referral type, status, referral date and client details. Then click Filter Results; Clear Filter restores the default." },
      { id: "1.4", title: "The referral list", script: "The bottom part shows the referrals found: referral number, client name, address, ID, referral date, law type, referral type, social worker and supervisor. To open a referral, double-click its row." },
      { id: "1.5", title: "Printing and exporting to Excel", script: "The print button shows the list in print preview. From there you can print all or some pages, choose a printer and copies, save as PDF, or open a new email with the file attached. Clicking EXCEL exports the data to Excel." },
    ],
  },
  {
    id: "2",
    title: "Opening a law referral",
    intro: "In this chapter we open a new law referral, for a client already known to welfare and for a new client.",
    steps: [
      { id: "2.1", title: "Checking whether the client is known", script: "Before opening a referral, check whether the client is already known to welfare. In the main menu click the search button, and in the File Search screen enter the details of the reported client. Run a full search, in active and closed files. If the client exists, their details appear in the results, and double-clicking the name takes you to the client file." },
      { id: "2.2", title: "A referral for a known client", script: "In the client file, click the Laws tab. It shows the law referrals already opened for the client, which you can filter by client, law area, status and opening date. To open a new report, click New Referral." },
      { id: "2.3", title: "Opening a new referral", script: "In the Open New Referral window choose the law area and the referral type, and fill in the client details: ID, last name and first name. Fields marked with an asterisk are required. If the referral is anonymous, check Is this an anonymous referral, and the system lets you open it without the client's identity details. Then click Open." },
      { id: "2.4", title: "A referral for an unknown client", script: "If the client is not known in the authority's data, the system warns that no matching client was found and asks whether to open a referral or a new file. Click New Law Referral. The Open New Referral window opens, where you fill in the law area, referral type and client details, just like for a known client." },
      { id: "2.5", title: "A referral about several family members", script: "When a report concerns several family members, open the referral for one of them and link the other family members inside the referral. But if the report concerns clients from different family files, open a separate referral for each client.", warning: "Clients from different family files are not added to the same referral: each gets their own referral." },
    ],
  },
  {
    id: "3",
    title: "Documenting the referral",
    intro: "Once the referral is open, we document the report and the service recipients, and decide whether to close it.",
    steps: [
      { id: "3.1", title: "The referral screen", script: "This is the Youth Law Referral screen. The top part records the referral data: the handling and opening social workers, referral type, referral and documentation dates, whether it came in during on-call duty, and how it was received: phone, fax, email, meeting or site. Here you also mark suspected harm and record the referral status." },
      { id: "3.2", title: "Referral essence and reporter details", script: "In Referral Essence choose the essence from the list, and set the urgency and the date by which a decision is needed. At the bottom, under Reporter Details, record who reported: name, phone, workplace, role, email and relation to the service recipient." },
      { id: "3.3", title: "Adding a service recipient", script: "To add another family member, click Add Service Recipient in the Service Recipient Details section, fill in ID, last name, first name, gender and date of birth, and click Add. The system checks whether referrals were opened for them before, and whether they are already known to the department in a file or a referral." },
      { id: "3.4", title: "Service recipient details", script: "For each service recipient click Service Recipient Details to fill in more information. If the client is known in the system, the relevant data fills in automatically: name, ID, date of birth, phone, marital status and addresses. Under Service Recipient Characteristics record characteristics, school framework, whether there is a contact such as a lawyer or guardian, and disability type." },
      { id: "3.5", title: "Contacts and identifying needs", script: "In the Contacts tab record the recipient's contacts and main caregivers. Click Add Contact and fill in name, ID, type, phone and email. In the Identifying Additional Needs tab record the check the social worker made, the person responsible and the check status." },
      { id: "3.6", title: "Treatment sheet for the referral", script: "At the top of the referral screen there is a Treatment Sheet button. There you record actions and information related to this referral, and they appear only in this referral's own sheet." },
      { id: "3.7", title: "Closing the referral", script: "After documenting the referral, the social worker decides whether to open an intervention or close it. To close, change the referral status to Closed and choose the closing reason: for example transferred to another authority, no information allowing progress, no grounds for law social worker involvement, the minor turned 18, or death." },
      { id: "3.8", title: "Transfer to another authority", script: "If the closing reason is Transferred to another authority, the Transfer to Another Authority button appears. Clicking it opens a form for the transfer details: reason, the receiving department, the contact person there and their role, transfer date, receipt confirmation date and updating the family." },
    ],
  },
  {
    id: "4",
    title: "The intervention",
    intro: "When it is decided to act, an intervention is opened for the referral. In this chapter we meet the intervention screen and add activities.",
    steps: [
      { id: "4.1", title: "Going to the intervention", script: "To open an intervention for the referral, click Go to Intervention in the service recipient's row in the Service Recipient Details section. The Youth Law Intervention Process screen opens." },
      { id: "4.2", title: "The intervention screen", script: "The top of the screen shows the social worker and supervisor linked to the intervention, and its status. You can also close the intervention through the status field. To replace the social worker managing the intervention, record it by clicking Record Law Social Worker Change." },
      { id: "4.3", title: "Choosing the relevant law", script: "Click Choose the Relevant Law and set the specific law the intervention is built on. Double-clicking a law opens a form with the text of the law itself. After choosing, the system shows the activities recommended for the social worker in the intervention." },
      { id: "4.4", title: "Adding an activity", script: "In the Add Activity row choose the action you want, from the recommended or possible activities. Each law has the activities that fit it. Click Add Action. The action appears in the list at the bottom with its opening date. To open it and update data, double-click the activity name.", tip: "You can link the same action to all clients in the referral, so you don't repeat it several times." },
      { id: "4.5", title: "Intervention treatment sheet", script: "Some intervention actions have a structured process, so each is recorded in its own form. Other actions are recorded freely in the intervention's treatment sheet, by clicking Treatment Sheet on the left. Click New Row, choose the contact type, such as home visit, discussion or referral, and fill in the details." },
      { id: "4.6", title: "Attaching documents", script: "At any stage, clicking Documents opens the documents display and scanning form. You can attach any file type: PDF, Word, Excel, image or an Outlook email, directly from the scanner, or drag files and whole folders to the marked area. You can change a document's description, link it to a subject and to a family member, and send files in a new email." },
    ],
  },
  {
    id: "5",
    title: "Intervention activities",
    intro: "In this chapter we go through the activities you can record in a youth law intervention, each in its own form.",
    steps: [
      { id: "5.1", title: "Intervention type", script: "In the Intervention Type form record the type of intervention set, in light of the law or under the law, and its dates. The fields, such as extension reasons, change with the intervention type. If another party's approval is needed, you can send them a task. A change of type is not opened in a separate form: click Change Intervention Type to see all changes in sequence." },
      { id: "5.2", title: "Report to the police", script: "In the Report to Police form record reports to the police. In youth law you can fill in the report on helpless minors here and print it from the system. In the Police Report Status window follow the date of every police action: opening a file, investigation, transfer to child investigators, transfer to the prosecution, indictment and closing the file." },
      { id: "5.3", title: "Service recipient consent", script: "This form records an approach to the service recipient for their consent: a confidentiality waiver, to receive information from external parties, or agreement to a treatment contract. Depending on the consent type you choose, a link to the relevant form opens." },
      { id: "5.4", title: "Referrals to treatment providers", script: "Here you record cases where service recipients are sent during the intervention to treatment outside the welfare department. Record the service type, the provider's contact details, the dates, whether an extension is needed, and attach the progress reports." },
      { id: "5.5", title: "Emergency measures", script: "In the Emergency Measures form record actions taken in an emergency, when you must act fast on a route different from the usual one. Record the approval date, when the measures were taken, which measures, and how the service recipient was notified." },
      { id: "5.6", title: "Referral to committees", script: "Here you record referrals to other committees during the intervention, and attach the committee protocol. First fill in the data common to all committees. After choosing the specific committee, its own fields open." },
      { id: "5.7", title: "Exemption committee", script: "In the Exemption Committee form choose the clients the request is submitted for, and fill in the exemption data: request type, referral date and reason. When an answer arrives, update the committee decision data. You can attach documents to the request as needed." },
    ],
  },
  {
    id: "6",
    title: "Legal actions",
    intro: "In this chapter we record the actions with the court: from the request for a judicial decision, through the decision itself, to a request for change.",
    steps: [
      { id: "6.1", title: "Request for a judicial decision", script: "In youth law the legal process starts with a request for a judicial decision. Each request can ask for several actions, and for each action you state the requested time and which clients in the referral it is for. At the top fill in the court name, its location, the date sent to court and the case number." },
      { id: "6.2", title: "Help information and creating a decision", script: "Clicking Help Information in the action's row shows the data the social worker must add when requesting this action, for actions that have such information. When the court's answer arrives, open the decision form from the request form by clicking Create Decision." },
      { id: "6.3", title: "Receiving a judicial decision", script: "In the Judicial Decision form record the court's answer to each decision requested, and whether it matches the recommendation. Earlier decisions also appear here, and you can mark whether they are still relevant. Two weeks before a decision's end date, the managing social worker gets a reminder task that it is about to expire.", tip: "A decision that arrived from the court without a request can be opened directly, not from a request." },
      { id: "6.4", title: "Request to change a decision", script: "To request a change in a decision, click Request to Change Decision in its row. In the form that opens record the request: court, type of change, date sent and the reason. Each action opens from the previous one and is linked to it, and Back to Judicial Decision returns you to the decision." },
      { id: "6.5", title: "Documents for court", script: "This form tracks the documents to be submitted to court, such as a report, and their submission dates. When you choose the document type, you can open a help form explaining how to build it, and even produce the document directly from the system, if such a document was received from the ministry." },
    ],
  },
  {
    id: "7",
    title: "Alerts and reminders",
    intro: "In the last chapter we see how the system reminds you what is about to expire and who is turning 18.",
    steps: [
      { id: "7.1", title: "Court decisions about to end", script: "On the Law Referral Search screen click Court Decisions About to End. You see the decisions in interventions you manage, still active, whose end date is less than two weeks away: service recipient name, decision type and end date. Double-clicking the name takes you to the intervention." },
      { id: "7.2", title: "Youths turning 18 with an active intervention", script: "In youth law there is also the Children Aged 18 with an Active Intervention button. It shows active interventions of youths from two weeks before they turn 18: name, date of birth, age and referral number. Here too double-clicking the name opens the intervention, and a task is sent to the social worker through the task system." },
      { id: "7.3", title: "More actions in every report", script: "Every report offers actions around the process: scanning and attaching documents, sending tasks and reminders to department staff, showing ministry forms, and producing forms and reports from the data you entered. Good luck!" },
    ],
  },
];
