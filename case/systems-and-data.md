# Systems and data

[Case home](../README.md) · [People](people.md) · [Customers and vendors](customers-and-vendors.md)

Use this inventory to follow a record across Husky’s teams, systems, and paper files. It shows where the same information may turn up in more than one place.

| System or process | Owner | What it holds or does |
| --- | --- | --- |
| Vehicle compute unit | Vehicle Engineering | Runs the driving software and fallback unit. Husky builds the driving software; Merlion supplies hardware and firmware. |
| Fleet Operations Platform | Fleet Operations | Receives vehicle location, speed, temperature, and fault telemetry over cellular links. Runs in the main AWS account. |
| Customer portal | Government and Healthcare Cloud | Handles orders, signed delivery records, and government and healthcare shipments. Runs in its own AWS account. |
| Model training pipeline | AI Engineering | Stores road camera and sensor recordings, labeled driving data, and maps. Trains models in the main AWS account. |
| Corporate IT | IT and Security | Email, single sign-on, laptops, source code repository, and build pipeline. |
| Shipping paperwork | Customer Order Desk | Bills of lading, chain-of-custody forms, tablet signatures, and scans. |
| Driver records | People team | Candidate and trainee records, some shared with Roadwise. |
| Fuel-card program | Finance | Fuel cards issued by Patriot Commerce Bank and used in the fueling workflow. |

## Follow the records

- **Hospital and patient-linked orders.** Records can include a patient reference number and insurer, department and contact, route, and people on the truck. The data travels between the portal, printed paperwork, tablets, and scans.
- **Repatriation orders.** Records can include flight and manifest details, inventory, and next-of-kin contact information. The portal, paper chain-of-custody forms, tablets, and scans hold copies.
- **Fleet and model data.** Fleet Operations sees truck telemetry. The model training pipeline keeps road recordings, including people and vehicles captured on public roads. Source code, models, and firmware are kept across the source repository and training pipeline.
- **Cab camera footage.** Cameras face second drivers on trucks entering New York City. Footage is stored in the main AWS account.
- **Day-to-day AI use.** Engineers use an AI coding assistant. Support staff use a chatbot to draft customer replies. Teams have not written down who may use which tool.

Next: [Compare the inventory with Husky’s internal records](../exhibits/internal-records.md).
