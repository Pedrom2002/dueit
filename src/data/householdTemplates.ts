// Auto-generated from Household Management Database COMPLETE
// Do not edit manually — run: node scripts/generate_templates.js

import type { SubtaskType, TaskPriority } from '@/src/types';

export type BurnoutRisk = 'critical' | 'high' | 'medium' | 'low';

export interface TaskTemplateSubtask {
  title: string;
  type: SubtaskType;
  description: string;
  burnoutRisk: BurnoutRisk;
}

export interface TaskTemplate {
  id: string;
  name: string;
  frequency: string;
  suggestedRecurrence: 'daily' | 'weekly' | 'monthly' | 'yearly' | null;
  suggestedPriority: TaskPriority;
  subtasks: TaskTemplateSubtask[];
}

export interface TaskTemplateCluster {
  id: number;
  name: string;
  icon: string;
  tasks: TaskTemplate[];
}

export const TASK_TEMPLATE_CLUSTERS: TaskTemplateCluster[] = [
  {
    id: 1,
    name: 'Strategic Household Planning',
    icon: '📋',
    tasks: [
      {
        id: 'tpl-1-0',
        name: 'Annual Household Calendar Setup',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Enter all fixed dates into shared calendar with colour coding',
            type: 'physical',
            description:
              'Every confirmed date in the shared calendar; colour-coded by category for visual scannability and conflict detection',
            burnoutRisk: 'high',
          },
          {
            title: 'Identify every school holiday and coverage gap',
            type: 'mental',
            description:
              'Map school holidays against work calendars; find every day where children are off school but adults are working  1216 weeks ahead',
            burnoutRisk: 'high',
          },
          {
            title: 'Plan and book childcare solutions for all holiday gaps',
            type: 'physical',
            description:
              'Research, compare, and book holiday clubs, childminders, or grandparent support before spaces fill  good clubs open in January',
            burnoutRisk: 'high',
          },
          {
            title: 'Pre-book holiday travel while availability and price are good',
            type: 'physical',
            description:
              'Research destinations, book accommodation, transport, and key activities well in advance of family holiday dates',
            burnoutRisk: 'high',
          },
          {
            title: 'Schedule couple and individual adult time intentionally',
            type: 'mental',
            description:
              'Block dedicated adult-only time and individual recovery time in the calendar  it will not self-generate amid family demands',
            burnoutRisk: 'high',
          },
          {
            title: 'Submit annual leave requests strategically',
            type: 'physical',
            description:
              'Submit leave requests early; coordinate with co-adult to ensure holiday coverage aligns; check school holiday overlap with work peak periods',
            burnoutRisk: 'high',
          },
          {
            title: 'Walk through the full year with co-adult to surface conflicts',
            type: 'mental',
            description:
              'Joint review of the annual calendar  identify any periods of overload, conflicting commitments, or under-resourced care gaps',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-1-1',
        name: 'Annual Insurance & Subscription Audit',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Assess whether each subscription has been actively used',
            type: 'mental',
            description:
              'For every subscription: verify usage in past 3 months. If unused or barely used, cancel  do not renew passively',
            burnoutRisk: 'high',
          },
          {
            title: 'Benchmark insurance premiums 68 weeks before renewal',
            type: 'mental',
            description:
              'Run comparison quotes well before renewal date; auto-renewal virtually never returns the best premium',
            burnoutRisk: 'high',
          },
          {
            title: 'Compile a complete register of all insurance policies',
            type: 'mental',
            description:
              'Home, contents, car, life, health, pet, travel, income protection  list every active policy with insurer, premium, renewal date',
            burnoutRisk: 'high',
          },
          {
            title: 'Compile full list of all active subscriptions',
            type: 'mental',
            description:
              'Streaming, software, apps, gym, clubs, news, storage  exhaustive list with monthly and annual cost totals',
            burnoutRisk: 'high',
          },
          {
            title: 'Negotiate or cancel insurance and subscriptions',
            type: 'physical',
            description:
              'Call providers to negotiate; cancellation requests often unlock retention offers. Complete each cancellation fully and confirm',
            burnoutRisk: 'high',
          },
          {
            title: 'Store all renewal dates in household calendar with 6-week alerts',
            type: 'mental',
            description:
              "Set reminders 6 weeks before each renewal  next year's audit should be triggered proactively, not by the renewal invoice",
            burnoutRisk: 'high',
          },
          {
            title: 'Update payment methods and remove defunct card details',
            type: 'physical',
            description:
              'Ensure all active services have current payment details; remove any still billing to expired or cancelled cards',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-1-2',
        name: 'Annual Life Admin Audit',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title:
              'Compile master document of all household accounts, policies, and access credentials',
            type: 'physical',
            description:
              'If the primary admin adult is suddenly unavailable, can the other adult access every bank account, insurance policy, and utility provider? Document it.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Review all family wills and power of attorney documents',
            type: 'mental',
            description:
              'If either adult died tomorrow, would the surviving adult and children be legally and financially protected? Review annually.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Review and update guardianship nominations for children',
            type: 'mental',
            description:
              'If both adults were incapacitated, who has legal authority to care for the children? This must be documented and the nominated guardians must agree.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Review school catchment and future education pathway options',
            type: 'mental',
            description:
              'Secondary school catchment, grammar school eligibility, private school bursary deadlines - decisions made now constrain options in 2-3 years.',
            burnoutRisk: 'high',
          },
          {
            title: 'Update beneficiary designations on pensions and investments',
            type: 'mental',
            description:
              'Marriage, divorce, new children - any life change requires beneficiary updates. Default designations may not reflect current wishes.',
            burnoutRisk: 'high',
          },
          {
            title: 'Verify life insurance cover is adequate for current circumstances',
            type: 'mental',
            description:
              'Cover should reflect current mortgage, childcare costs, and income replacement needs. A policy taken out 5 years ago may be woefully inadequate.',
            burnoutRisk: 'critical',
          },
        ],
      },
      {
        id: 'tpl-1-3',
        name: 'Crisis & Contingency Planning',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Brief co-adult on all critical upcoming dependencies',
            type: 'mental',
            description:
              'If one adult were suddenly unavailable for a week, could the other run every system? If not, the briefing gap is the crisis.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Create if-then plans for common disruptions',
            type: 'mental',
            description:
              'Car breakdown, school closure, adult illness, boiler failure, pipe burst - each needs a pre-decided response plan, not improvisation under stress.',
            burnoutRisk: 'high',
          },
          {
            title: 'Map single points of failure in household logistics',
            type: 'mental',
            description:
              'Identify every task that only one adult can do - if that adult is ill or away, the household fails. Build redundancy for each.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Review household cash float adequacy',
            type: 'mental',
            description:
              'Ensure physical cash and instant-access funds can cover 72 hours of emergency spending without relying on card payments or bank transfers.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Test backup childcare arrangements',
            type: 'physical',
            description:
              "Confirm that backup carers (grandparents, neighbours, emergency contacts) are still available and willing - do not assume last year's arrangement still holds.",
            burnoutRisk: 'high',
          },
          {
            title: 'Update key information pack for emergency carers',
            type: 'physical',
            description:
              'Allergies, medications, school gate codes, alarm codes, pet feeding, GP details - all in one document a substitute carer can use immediately.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-1-4',
        name: 'Household Delegation & Load Balancing Review',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Assess invisible labour burden',
            type: 'mental',
            description:
              'Track mental load tasks (planning, remembering, anticipating) separately from physical tasks - the invisible load is where burnout originates.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Audit current task distribution between adults',
            type: 'mental',
            description:
              'Count actual tasks completed by each adult in the past month - perception of fairness and reality of fairness rarely match without data.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Evaluate whether any tasks can be outsourced',
            type: 'mental',
            description:
              'Cleaning service, meal kit delivery, ironing service, gardener - calculate cost vs. time saved vs. burnout reduction.',
            burnoutRisk: 'high',
          },
          {
            title: 'Identify tasks suitable for delegation to children',
            type: 'mental',
            description:
              'Age-appropriate chore assignment builds responsibility and reduces adult load - but requires initial training investment and ongoing quality monitoring.',
            burnoutRisk: 'high',
          },
          {
            title: 'Identify who is the "default parent" for each category and rebalance',
            type: 'mental',
            description:
              'The default parent is the one children go to, the one school calls, the one who "just knows" what needs doing. If it is always the same adult, the system is failing.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Negotiate rebalancing with co-adult constructively',
            type: 'mental',
            description:
              'Present data, not accusations. Use task counts not feelings. Agree specific transfers with named ownership and review dates.',
            burnoutRisk: 'critical',
          },
        ],
      },
      {
        id: 'tpl-1-5',
        name: 'Household Values & Rules Alignment',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Align on social media and technology boundaries for the family',
            type: 'mental',
            description:
              "Posting children's photos, family privacy, device-free zones and times - both adults must agree and model the same standards.",
            burnoutRisk: 'high',
          },
          {
            title: 'Discuss and agree financial priorities for next quarter',
            type: 'mental',
            description:
              'Savings goals, large purchases, holiday budget, home improvements - financial disagreements are a leading source of relationship stress.',
            burnoutRisk: 'high',
          },
          {
            title: 'Discuss discipline approaches and agree shared strategy',
            type: 'mental',
            description:
              'Consequences, tone, escalation - if adults disagree on approach, children exploit the gap and neither strategy works.',
            burnoutRisk: 'high',
          },
          {
            title: "Review children's responsibilities and update for age progression",
            type: 'mental',
            description:
              'A 6-year-old can set the table; a 10-year-old can load the dishwasher. Update expectations annually and train new skills actively.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Review household rules and ensure both adults are consistent',
            type: 'mental',
            description:
              'Screen time rules, bedtime rules, pocket money rules, chore expectations - inconsistency between adults undermines every rule.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-1-6',
        name: 'Monthly Budget Review',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Adjust savings and investment contributions if needed',
            type: 'physical',
            description:
              'Revise standing orders or scheduled transfers if household income or priorities have shifted',
            burnoutRisk: 'high',
          },
          {
            title: 'Audit meal delivery and takeaway spending',
            type: 'mental',
            description:
              'Track how often convenience food replaces cooking. High frequency signals time poverty or burnout rather than preference.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Check all direct debits processed at correct amount',
            type: 'physical',
            description:
              'Verify every scheduled payment cleared at the expected value; flag any unexplained amount changes to providers',
            burnoutRisk: 'high',
          },
          {
            title: 'Compare spending to budget targets by category',
            type: 'mental',
            description:
              'Identify overspend categories; conduct root-cause analysis rather than just noting the variance',
            burnoutRisk: 'high',
          },
          {
            title: 'Flag any insurance or service contract expiries',
            type: 'mental',
            description:
              'Note every subscription, insurance policy, and service contract expiring in the next 90 days requiring comparison or renewal decision',
            burnoutRisk: 'high',
          },
          {
            title: 'Project large expenses in the next 60 days',
            type: 'mental',
            description:
              'Review calendar forward: school fees, car service, insurance renewals, birthday gifts, holiday deposits  before they arrive',
            burnoutRisk: 'high',
          },
          {
            title: "Pull and categorise prior month's transactions",
            type: 'physical',
            description:
              'Download bank/card statements; categorise every transaction into household budget categories  groceries, childcare, utilities, clothing, etc.',
            burnoutRisk: 'high',
          },
          {
            title: 'Review childcare costs and tax relief claims',
            type: 'mental',
            description:
              'Childcare vouchers, tax-free childcare portal, employer schemes - ensure every eligible pound is being claimed. Unclaimed relief is lost money.',
            burnoutRisk: 'high',
          },
          {
            title: 'Review emergency fund adequacy',
            type: 'mental',
            description:
              'Confirm emergency fund covers at least 3 months of essential household costs; flag if a large recent expense has depleted it',
            burnoutRisk: 'high',
          },
          {
            title: 'Share financial summary with co-adult',
            type: 'mental',
            description:
              "Ensure full financial transparency  both adults must understand the household's financial position. Opacity is a relationship risk",
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-1-7',
        name: 'Seasonal Household Transition Planning',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Adjust household schedule template for new season',
            type: 'mental',
            description:
              'School year vs. summer holiday has completely different daily logistics  build the new template in advance, not reactively',
            burnoutRisk: 'high',
          },
          {
            title: 'Audit clothing and gear before the season begins',
            type: 'mental',
            description:
              'Assess what still fits, what is worn out, what needs replacing before the season demands it  growth in children is non-linear',
            burnoutRisk: 'high',
          },
          {
            title: 'Book tradesperson visits before demand peaks',
            type: 'physical',
            description:
              'Boiler engineer in August (not October), chimney sweep in September, garden clearance in autumn  demand makes late booking impossible',
            burnoutRisk: 'high',
          },
          {
            title: 'Define the seasonal deep-clean scope for each transition',
            type: 'mental',
            description:
              'Identify which home systems, rooms, or areas require seasonal attention: gutters, heating, AC, garden furniture, insulation',
            burnoutRisk: 'high',
          },
          {
            title: 'Identify the approaching seasonal transition 46 weeks ahead',
            type: 'mental',
            description:
              'September, January, April, July each bring fundamentally different household rhythms  anticipate the transition before it arrives',
            burnoutRisk: 'high',
          },
          {
            title: 'Review and update emergency supplies for seasonal risks',
            type: 'physical',
            description:
              'Winter: ice scraper, thermal blankets, salt for paths. Summer: sun protection, insect repellent, travel first aid. Replenish before needed',
            burnoutRisk: 'high',
          },
          {
            title: 'Update the household maintenance log',
            type: 'mental',
            description:
              'Record what was done and when; build institutional memory so maintenance intervals are tracked accurately, not estimated from recollection',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-1-8',
        name: 'Weekly Household Review & Forward Planning',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Anticipate needs before they become tasks',
            type: 'mental',
            description:
              'The cognitive labour of noticing that shoes are getting tight, the medicine cabinet is low, the birthday is next week, the coat zip is broken. Anticipation IS the mental load.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Assign named ownership for every task',
            type: 'mental',
            description:
              "One name per task  not 'we will do it' or 'someone should do it'. Shared ownership without a named lead means the task fails",
            burnoutRisk: 'critical',
          },
          {
            title: 'Brief any external caregivers on the week ahead',
            type: 'mental',
            description:
              'Inform childminders, au pairs, grandparents of school collection times, activity changes, medical needs, and household schedule',
            burnoutRisk: 'critical',
          },
          {
            title: 'Capture and formally reschedule carryovers',
            type: 'mental',
            description:
              'Anything not completed must be explicitly rescheduled with a new owner and date  not silently re-absorbed by one adult',
            burnoutRisk: 'critical',
          },
          {
            title: 'Draft the weekly meeting agenda',
            type: 'mental',
            description:
              'Capture open items from last week, decisions needed this week, and anything any family member needs to raise',
            burnoutRisk: 'critical',
          },
          {
            title: 'Facilitate the household meeting',
            type: 'physical',
            description:
              'Run a structured 1520 min check-in involving all adults; include age-appropriate items for children (weekend plans, chores, upcoming events)',
            burnoutRisk: 'critical',
          },
          {
            title: 'Identify gaps in coverage for children',
            type: 'mental',
            description:
              "Find any slot where a child's whereabouts are unaccounted for and arrange cover before the gap becomes a crisis",
            burnoutRisk: 'critical',
          },
          {
            title: 'Identify upcoming weather-dependent tasks',
            type: 'mental',
            description:
              'Check forecast for the week - garden work, outdoor events, drying laundry, school walk vs. drive decisions all depend on weather awareness.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Map dependencies between commitments',
            type: 'mental',
            description:
              'Identify which events require advance action: packed sports kits, medications collected, signed forms returned, carpool arrangements, childcare cover',
            burnoutRisk: 'critical',
          },
          {
            title: 'Monitor household mood and stress level',
            type: 'mental',
            description:
              "Assess whether the current week's load is sustainable; flag overload early rather than reacting to breakdown",
            burnoutRisk: 'critical',
          },
          {
            title: "Pre-order or reserve anything needed for the week's events",
            type: 'physical',
            description:
              'Birthday cake collection, fancy dress costume, specific ingredients for school bake sale - if it needs ordering, order by Sunday evening.',
            burnoutRisk: 'high',
          },
          {
            title: "Reconcile each adult's work travel or late meetings for the week",
            type: 'mental',
            description:
              'Identify evenings where one adult will be absent - these are single-parent evenings requiring adjusted routines and possibly external support.',
            burnoutRisk: 'critical',
          },
          {
            title: "Review previous week's task completion rate",
            type: 'mental',
            description:
              'Assess which tasks were completed, which were dropped, and why - patterns of repeated failure indicate systemic overload, not laziness.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Scan the full family calendar 710 days out',
            type: 'mental',
            description:
              'Identify every commitment, appointment, activity, and obligation across all family members before the week starts  not during it',
            burnoutRisk: 'critical',
          },
          {
            title: 'Update shared household calendar immediately',
            type: 'physical',
            description:
              'Sync any decisions, new bookings, or changed arrangements to the shared calendar while context is fresh',
            burnoutRisk: 'critical',
          },
        ],
      },
    ],
  },
  {
    id: 2,
    name: 'Childcare - Daily Logistics',
    icon: '👶',
    tasks: [
      {
        id: 'tpl-2-0',
        name: 'Active Supervision & Watching',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Maintain arms-reach supervision near any water',
            type: 'physical',
            description:
              'Bath, paddling pool, pond, pool, beach. Drowning is silent and takes seconds. No phone, no distraction, no reliance on older siblings. Arms reach, eyes on.',
            burnoutRisk: 'critical',
          },
          {
            title: "Maintain constant awareness of children's safety and whereabouts",
            type: 'mental',
            description:
              'The background cognitive load of always knowing where each child is and what they are doing. This is not a task you start and finish - it runs continuously during all waking hours.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Manage handover of supervision between adults explicitly',
            type: 'mental',
            description:
              'When one parent leaves a room or house, supervision responsibility must be explicitly transferred. Assumed handovers are how accidents happen.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Monitor children during screen time for content and duration',
            type: 'mental',
            description:
              'Even with parental controls, children find unexpected content. Periodic check-ins on what they are watching, playing, and who they are communicating with.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Provide enriching interaction during supervision, not just safety monitoring',
            type: 'mental',
            description:
              'Supervision time is also developmental time. Engage in conversation, imaginative play, reading, teaching moments. Passive watching is safe but not stimulating.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Supervise outdoor play and garden activities',
            type: 'physical',
            description:
              'Direct visual supervision for young children near roads, water, or garden hazards. Older children need periodic check-ins rather than constant presence.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-2-1',
        name: 'After-School Collection & Transition',
        frequency: 'Daily (school days)',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Allow arriving parent 10 minutes to transition before full engagement',
            type: 'mental',
            description:
              'The parent arriving from work needs a brief decompression window. The at-home parent needs immediate relief. Negotiate this handover explicitly.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Arrange alternative collection when needed',
            type: 'mental',
            description:
              'On days when primary parent cannot collect: arrange secondary caregiver, confirm with school that the alternative adult is authorised to collect',
            burnoutRisk: 'critical',
          },
          {
            title: 'Arrive or arrange arrival before collection time',
            type: 'physical',
            description:
              'Schools release children at fixed times regardless of adult schedule; late collection causes distress and erodes school trust in the family',
            burnoutRisk: 'critical',
          },
          {
            title: 'Brief child on the afternoon schedule',
            type: 'mental',
            description:
              "Children regulate better with predictability; 'we're going to X then Y' prevents resistance and emotional escalation from surprise",
            burnoutRisk: 'critical',
          },
          {
            title: 'Coordinate with school on any incident or note from the day',
            type: 'mental',
            description:
              'Check bag for communications from school; respond to any notes, accident slips, or messages within 24 hours',
            burnoutRisk: 'critical',
          },
          {
            title: 'Debrief child on school day while maintaining emotional availability',
            type: 'mental',
            description:
              'Children share selectively and often delayed. The car journey or walk home is the highest-value debrief window - but requires genuine presence, not distracted listening.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage activity-to-activity transitions with correct kit',
            type: 'physical',
            description:
              'Transport to and from after-school activities; ensure correct kit is packed; manage timing so the child arrives not frantic and not late',
            burnoutRisk: 'critical',
          },
          {
            title: 'Manage homework-snack-activity sequencing',
            type: 'mental',
            description:
              'The after-school window is 2-3 hours. Homework, snack, extracurricular, bath, dinner, reading, bed - the sequence matters and varies daily.',
            burnoutRisk: 'high',
          },
          {
            title: 'Provide after-school snack and decompression time',
            type: 'physical',
            description:
              'After-school hunger and emotional depletion are real and biologically driven  snack + unstructured time before any demands',
            burnoutRisk: 'critical',
          },
          {
            title: "Read the child's emotional state at collection",
            type: 'mental',
            description:
              "Assess child's body language before asking about their day  arriving with high demands immediately after school is a mismatch with the child's need for decompression",
            burnoutRisk: 'critical',
          },
          {
            title: 'Track collection time and logistics every day',
            type: 'mental',
            description:
              'Who collects today, by what method, from which gate  this changes with extracurricular days, work meetings, and weather and cannot be assumed fixed',
            burnoutRisk: 'critical',
          },
        ],
      },
      {
        id: 'tpl-2-2',
        name: 'Daily Feeding Routine (Babies & Toddlers)',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Clean and sterilise feeding equipment daily',
            type: 'physical',
            description:
              'Bottles, teats, sippy cups, bowls, spoons - wash and sterilise after every use until age 12 months minimum.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage weaning progression and food introduction diary',
            type: 'mental',
            description:
              'Introduce new foods systematically, track reactions, maintain food diary for allergy identification. Follow NHS weaning guidance.',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor fluid intake and nappy output',
            type: 'mental',
            description:
              'Dehydration in babies is dangerous. Track wet nappies as a proxy for hydration. Fewer than 6 wet nappies in 24 hours warrants GP call.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Prepare age-appropriate meals with safe textures',
            type: 'physical',
            description:
              'Choking risk assessment for every food. Grapes halved, sausages sliced lengthways, hard foods avoided before molars erupt.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Prepare bottles or breastfeed on schedule',
            type: 'physical',
            description:
              'Formula preparation, sterilisation, temperature checking, or breastfeeding schedule management. Feeds every 2-4 hours for infants.',
            burnoutRisk: 'critical',
          },
        ],
      },
      {
        id: 'tpl-2-3',
        name: 'Evening Bath and Bedtime Routine',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Deliver bedtime ritual: stories, songs, conversation',
            type: 'physical',
            description:
              'The bedtime ritual creates the physiological transition to sleep  rushing it generates re-settling cycles that cost more time than the ritual takes',
            burnoutRisk: 'critical',
          },
          {
            title: 'Determine which children need bath or shower tonight',
            type: 'mental',
            description:
              'Frequency depends on age, activity level, and skin health  track hygiene against schedule, not assumption',
            burnoutRisk: 'critical',
          },
          {
            title: 'Dry, apply skin treatments, and dress in nightwear',
            type: 'physical',
            description:
              'Post-bath: full drying including ears; any prescribed skin treatments (eczema cream, etc.); dress in clean, appropriate nightwear',
            burnoutRisk: 'critical',
          },
          {
            title: 'Initiate bath at the right time relative to bedtime target',
            type: 'mental',
            description:
              'Starting bath 15 minutes late cascades into a 45-minute delayed sleep onset  this is a time-critical initiation task requiring active clock management',
            burnoutRisk: 'critical',
          },
          {
            title: 'Manage night waking and re-settling',
            type: 'physical',
            description:
              'Respond to child waking after initial sleep; frequency and duration highly variable; chronic night waking causes significant adult sleep deprivation',
            burnoutRisk: 'critical',
          },
          {
            title: 'Manage screen time wind-down 30 minutes before bath',
            type: 'mental',
            description:
              'Screens before bed disrupt sleep onset - enforcing the boundary nightly requires consistency and resilience against negotiation.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage teeth brushing: 2 minutes, correct technique',
            type: 'physical',
            description:
              '2 minutes twice daily for every child every day; resistance management; technique supervision  non-negotiable health task',
            burnoutRisk: 'critical',
          },
          {
            title: 'Prepare next-day clothes and bags during bedtime routine',
            type: 'physical',
            description:
              'The overlap between bedtime supervision and next-day prep is the most time-efficient window - but requires split attention across children.',
            burnoutRisk: 'high',
          },
          {
            title: "Prepare tomorrow's school items post-bedtime",
            type: 'physical',
            description:
              "After children sleep: check tomorrow's bag, sign any forms found today, set out tomorrow's uniform  loop back to morning prevention",
            burnoutRisk: 'critical',
          },
          {
            title: 'Run bath to safe temperature and supervise young children',
            type: 'physical',
            description:
              'Under-5s require constant supervision in the bath; temperature check is non-negotiable; drowning risk is real and preventable',
            burnoutRisk: 'critical',
          },
          {
            title: 'Stay present until child is settled',
            type: 'physical',
            description:
              'Particularly for under-7s, physical presence during the sleep transition is often required  this cannot be rushed without consequences',
            burnoutRisk: 'critical',
          },
          {
            title: 'Track sleep quality patterns and flag persistent problems',
            type: 'mental',
            description:
              'Notice if sleep quality is deteriorating over weeks: night terrors, sleep resistance, early waking  identify potential causes and escalate if needed',
            burnoutRisk: 'critical',
          },
          {
            title: 'Wash hair: manage resistance, tangles, and timing',
            type: 'physical',
            description:
              'Hair washing is a frequent high-conflict point; requires patience, technique (detangler, distraction), and sufficient time allocation',
            burnoutRisk: 'critical',
          },
        ],
      },
      {
        id: 'tpl-2-4',
        name: 'Morning School Routine',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Administer any morning medication on schedule',
            type: 'physical',
            description:
              "Asthma inhalers, ADHD medication, eczema creams - medication timing affects the child's entire school day. Missing a dose has real consequences.",
            burnoutRisk: 'critical',
          },
          {
            title: 'Calculate correct wake-up time the night before',
            type: 'mental',
            description:
              'Work backward from school start: travel time + getting-dressed time + breakfast time + unexpected-delay buffer. Change this calculation when season or mode of transport changes',
            burnoutRisk: 'critical',
          },
          {
            title: 'Check weather and adjust clothing layers accordingly',
            type: 'mental',
            description:
              'Children cannot self-regulate layering decisions. Sending a child without a coat when rain is forecast creates a cold, wet, miserable child by collection.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Conduct final bag-check against day-specific requirements',
            type: 'mental',
            description:
              'Sports kit days, show-and-tell, reading folders, library books, permission slips, school-specific items  this checklist changes weekly and cannot be delegated to the child',
            burnoutRisk: 'critical',
          },
          {
            title: 'Execute school transport  walk, drive, or carpool',
            type: 'physical',
            description:
              'Transport child safely and on time; manage traffic, weather, and school gate congestion; account for route variability',
            burnoutRisk: 'critical',
          },
          {
            title: 'Issue departure warnings and manage exit timing',
            type: 'mental',
            description:
              '10-minute, 5-minute, and shoes-on warnings; absorb the schedule anxiety without transmitting it as emotional dysregulation to the child',
            burnoutRisk: 'critical',
          },
          {
            title: 'Prepare and serve breakfast appropriate to each child',
            type: 'physical',
            description:
              'Adequate caloric intake before school affects concentration and behaviour; manage food resistance without creating conflict at the worst time of day',
            burnoutRisk: 'critical',
          },
          {
            title: 'Prepare the night before: bags, uniform, PE kit, lunchbox',
            type: 'physical',
            description:
              'Lay out clothes, pack school bags, prepare lunchbox components, sign any forms due  morning failures almost always originate as night-before failures',
            burnoutRisk: 'critical',
          },
          {
            title: 'Set own alarm to allow full pre-departure routine',
            type: 'physical',
            description:
              "Parent wake time must precede child wake time sufficiently to be physically and emotionally ready before the child's morning demands begin",
            burnoutRisk: 'critical',
          },
          {
            title: 'Sign in late or communicate attendance issues if applicable',
            type: 'physical',
            description:
              'If late or absent, contact school via the required channel within required timeframe  failing to do so triggers safeguarding follow-ups',
            burnoutRisk: 'critical',
          },
          {
            title: 'Supervise or assist with dressing (age-dependent)',
            type: 'physical',
            description:
              'Younger children require direct physical help; older children require prompting and monitoring to prevent uniform disasters',
            burnoutRisk: 'critical',
          },
          {
            title: 'Supervise teeth brushing and face washing',
            type: 'physical',
            description:
              '2 minutes morning and evening; managing daily resistance without creating dental health neglect is a persistent parenting task',
            burnoutRisk: 'critical',
          },
          {
            title: 'Wake each child with appropriate lead time for their temperament',
            type: 'physical',
            description:
              "Some children need 20 minutes; some need 5. Knowing the difference and building it into the schedule is the parent's cognitive task",
            burnoutRisk: 'critical',
          },
        ],
      },
      {
        id: 'tpl-2-5',
        name: 'Nappy & Toileting Management',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Communicate toileting status to all caregivers',
            type: 'mental',
            description:
              "School, nursery, grandparents, babysitters all need current information on the child's toileting stage, routines, and reward systems.",
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain nappy changing supplies at home and in changing bag',
            type: 'physical',
            description:
              'Nappies, wipes, bags, cream, change of clothes, changing mat - running out of any item mid-outing creates a hygiene crisis.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage toilet training progression with consistency',
            type: 'mental',
            description:
              'Toilet training requires 2-4 weeks of intense focus: frequent prompts, accident management, reward systems, night-time transition. Cannot be half-committed.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Monitor nappy rash and treat promptly',
            type: 'physical',
            description:
              'Apply barrier cream at every change. Persistent rash may indicate allergy, infection, or need for prescription treatment.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Stock and rotate spare clothes at nursery and in car',
            type: 'physical',
            description:
              'At least 2 full changes of clothes at nursery and 1 in the car boot. Check sizes quarterly as children outgrow them silently.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-2-6',
        name: 'School Drop-Off Logistics',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Conduct handover conversation at school gate',
            type: 'mental',
            description:
              'Brief verbal handover to teacher if needed (medication given, bad night sleep, emotional state) - teachers cannot support what they do not know about.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Confirm transport mode and departure time',
            type: 'mental',
            description:
              'Walk, drive, bus, carpool - the mode may change daily based on weather, schedule, and which adult is available. Decide the night before.',
            burnoutRisk: 'high',
          },
          {
            title: 'Handle separation anxiety or school refusal episodes',
            type: 'mental',
            description:
              'Age-dependent strategies for managing morning resistance - validate emotion while maintaining attendance. This can consume 20+ minutes of an already tight schedule.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Manage sibling logistics when schools differ',
            type: 'mental',
            description:
              'Different start times, different locations - the route planning and timing for multiple schools is exponentially more complex than single-school families.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Manage traffic, weather, and school gate congestion',
            type: 'physical',
            description:
              'Allow buffer time for rain, roadworks, and the school gate bottleneck - arriving stressed transmits anxiety to the child before their day starts.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-2-7',
        name: 'School Holiday & Childcare Coverage Planning',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Book holiday clubs, activities, and supplementary childcare',
            type: 'physical',
            description:
              'Make all bookings and payments; send confirmation details to all involved caregivers; store booking refs in the household calendar',
            burnoutRisk: 'high',
          },
          {
            title: 'Brief all external caregivers on child-specific needs',
            type: 'mental',
            description:
              'Every caregiver (grandparent, childminder, holiday club) must receive: dietary requirements, medical needs, emergency contacts, behavioural notes, allergen alerts',
            burnoutRisk: 'high',
          },
          {
            title: 'Build a visual day-by-day coverage map for each holiday',
            type: 'mental',
            description:
              'For each holiday day: who is providing childcare, at what location, with what backup? Visual map reveals gaps that verbal agreement misses',
            burnoutRisk: 'high',
          },
          {
            title: 'Coordinate annual leave to align with childcare gaps',
            type: 'mental',
            description:
              'Submit leave requests to cover residual uncovered days; negotiate with employer; balance fairly between both adults',
            burnoutRisk: 'high',
          },
          {
            title: 'Extract all school holiday dates at term start',
            type: 'mental',
            description:
              'Map every school holiday day against adult work calendars 1216 weeks in advance  gaps become crises when left to the week before',
            burnoutRisk: 'high',
          },
          {
            title: 'Plan loose activity itinerary for unstructured holiday days',
            type: 'mental',
            description:
              'Unplanned days with young children default to screen saturation and adult conflict  a loose plan dramatically reduces friction',
            burnoutRisk: 'high',
          },
          {
            title: 'Prepare and pack what each child needs for each provision',
            type: 'physical',
            description:
              'Each holiday club or caregiver may require specific kit, packed lunches, medical supplies, or permission documents',
            burnoutRisk: 'high',
          },
          {
            title: 'Prepare holiday activity packs for home-based days',
            type: 'physical',
            description:
              'Days without organised childcare need pre-planned activities: crafts, baking, outdoor games, educational activities. Unstructured days default to screen reliance.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Research and compare holiday club options by cost, quality, and location',
            type: 'mental',
            description:
              'Not all holiday clubs are equal. Check Ofsted registration, staff ratios, activity programmes, and pickup flexibility before committing.',
            burnoutRisk: 'high',
          },
          {
            title: 'Research holiday clubs by activity type, quality, and availability',
            type: 'mental',
            description:
              'Good holiday clubs in popular areas fill within 48 hours of booking opening  proactive research is the difference between choice and desperation',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-2-8',
        name: 'Weekend & Non-School Day Routine Management',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Balance structured activities with free play time',
            type: 'mental',
            description:
              'Over-scheduling weekends creates exhaustion for Monday; under-scheduling creates boredom spirals. Find the balance for each child.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Coordinate weekend social commitments across family',
            type: 'mental',
            description:
              'Birthday parties, sports matches, family visits, grocery shopping - all compete for weekend slots. Coordinate before committing to anything.',
            burnoutRisk: 'high',
          },
          {
            title: 'Ensure each child gets individual parent attention',
            type: 'mental',
            description:
              'In multi-child households, weekend is the opportunity for 1-on-1 time that weekday logistics deny - schedule it deliberately.',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain bedtime consistency on non-school nights',
            type: 'physical',
            description:
              'Weekend bedtime drift of more than 30 minutes creates Monday morning chaos - the recovery cost exceeds the Friday night benefit.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Plan weekend activity schedule by Thursday evening',
            type: 'mental',
            description:
              'Weekends without a plan default to screen time and parental guilt - even a loose structure prevents the Sunday evening regret cycle.',
            burnoutRisk: 'high',
          },
          {
            title: 'Prepare weekend meals and snacks in advance',
            type: 'physical',
            description:
              'Weekend cooking from scratch three times adds hours of kitchen time - batch prep Friday evening or use planned leftovers strategically.',
            burnoutRisk: 'medium',
          },
        ],
      },
    ],
  },
  {
    id: 3,
    name: 'Childcare - Health & Development',
    icon: '🏥',
    tasks: [
      {
        id: 'tpl-3-0',
        name: 'Acute Illness Management',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Administer medication correctly and at scheduled intervals',
            type: 'physical',
            description:
              'Weight-appropriate dosing, correct intervals, correct medication for the illness  errors here carry real health risk',
            burnoutRisk: 'critical',
          },
          {
            title: 'Arrange work coverage for the staying-home parent',
            type: 'mental',
            description:
              'Email manager and team; reschedule meetings; absorb professional cost  this career impact is real and is disproportionately borne by the primary caregiver',
            burnoutRisk: 'critical',
          },
          {
            title: 'Assess illness symptoms and determine severity',
            type: 'mental',
            description:
              "Evaluate: fever temperature, breathing quality, hydration, alertness  distinguish 'needs home rest' from 'requires urgent care'. This is real-time clinical judgment under stress",
            burnoutRisk: 'critical',
          },
          {
            title: 'Decide care pathway: home, GP, 111, or A&E',
            type: 'mental',
            description:
              'This decision requires accurate knowledge of when each pathway is appropriate; delayed A&E escalation is a clinical risk',
            burnoutRisk: 'critical',
          },
          {
            title: 'Ensure adequate hydration and appropriate nutrition',
            type: 'physical',
            description:
              'Sick children often refuse food but need hydration  maintain fluid intake; appropriate food when appetite returns',
            burnoutRisk: 'critical',
          },
          {
            title: 'Manage return-to-school decision',
            type: 'mental',
            description:
              "Balance fitness to return against school's exclusion policy (48h post-vomiting/diarrhoea); too early = reinfection; too late = unnecessary absence",
            burnoutRisk: 'critical',
          },
          {
            title: 'Monitor for deterioration requiring escalation',
            type: 'mental',
            description:
              'Know the red flags: persistent high fever, difficulty breathing, unusual drowsiness, persistent vomiting, rash  and escalate immediately',
            burnoutRisk: 'critical',
          },
          {
            title: 'Negotiate day-by-day coverage if illness spans multiple days',
            type: 'mental',
            description:
              'Explicitly agree who stays home each day of a multi-day illness  never assume; never default to the same parent every time',
            burnoutRisk: 'critical',
          },
          {
            title: 'Notify school of absence via required channel',
            type: 'physical',
            description:
              'Contact school by the method they specify (app, phone, email) before the school day begins; reference the absence policy exclusion rules',
            burnoutRisk: 'critical',
          },
          {
            title: 'Replenish medicine cabinet after illness depletes stock',
            type: 'physical',
            description:
              'Replace: child paracetamol, ibuprofen (liquid for under-10s), oral rehydration sachets, antiseptic, plasters  before next illness, not during it',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-3-1',
        name: 'Allergy & Dietary Intolerance Management',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Check EpiPen expiry dates monthly',
            type: 'physical',
            description:
              'Expired adrenaline auto-injectors are a life-threatening gap - set calendar reminders and keep spares at school and home.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Communicate allergy information to every caregiver',
            type: 'mental',
            description:
              'School, holiday clubs, playdate parents, grandparents, babysitters - every person who feeds your child needs written allergy information.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Maintain up-to-date allergy action plan',
            type: 'mental',
            description:
              'Document all known allergies, symptoms, thresholds, and emergency response steps - review with GP annually and after any reaction.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Prepare safe alternatives for party and school food events',
            type: 'physical',
            description:
              'Send safe cupcakes, party bags, or snacks so the child is included rather than excluded - this is emotional labour as much as physical.',
            burnoutRisk: 'high',
          },
          {
            title: 'Read food labels before every new product purchase',
            type: 'mental',
            description:
              'Manufacturers change recipes without warning - re-read labels on products previously deemed safe. May Contain warnings require judgement.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-3-2',
        name: 'Annual Flu Vaccination',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Administer post-vaccine comfort care and monitor reactions',
            type: 'physical',
            description:
              'Monitor for adverse reactions; manage injection-site soreness or mild fever; administer pain relief per weight and age',
            burnoutRisk: 'high',
          },
          {
            title: 'Arrange work absence and sibling logistics for appointment day',
            type: 'mental',
            description:
              'Notify employer; arrange cover for any sibling not attending the appointment; plan post-appointment monitoring time',
            burnoutRisk: 'high',
          },
          {
            title: 'Book appointment if not via school',
            type: 'physical',
            description:
              'Schedule with GP, pharmacy, or clinic; prepare questions on side effects, contraindications, and timing relative to other vaccines',
            burnoutRisk: 'high',
          },
          {
            title: 'Check whether school administers vaccines or separate appointment needed',
            type: 'mental',
            description:
              'Some primary schools administer nasal flu spray  confirm whether school service covers your child before booking privately',
            burnoutRisk: 'high',
          },
          {
            title: 'Notice seasonal risk window approaching',
            type: 'mental',
            description:
              'Recognise August/September = flu vaccination preparation window; do not wait for reminders that may not come',
            burnoutRisk: 'high',
          },
          {
            title: "Research current season's recommended vaccines by child's age",
            type: 'mental',
            description:
              "Check national health guidance for which vaccine is recommended for each child's age group this specific year",
            burnoutRisk: 'high',
          },
          {
            title: "Review each child's vaccination records for prior doses",
            type: 'mental',
            description:
              'Confirm history per child; identify who needs first dose vs. booster; flag any prior adverse reactions for the prescribing clinician',
            burnoutRisk: 'high',
          },
          {
            title: 'Transport child to appointment and manage anxiety',
            type: 'physical',
            description:
              'Travel to appointment; manage pre-vaccination anxiety using age-appropriate preparation strategies',
            burnoutRisk: 'high',
          },
          {
            title: 'Update vaccination health file',
            type: 'mental',
            description:
              'Record vaccine type, batch number, date, and provider; set booster reminder if second dose required within the season',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-3-3',
        name: 'Chronic Illness Management (Children)',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Administer daily medication on schedule without exception',
            type: 'physical',
            description:
              'Inhalers, insulin, anti-epileptics, immunosuppressants - timing matters clinically. Set alarms, maintain supplies, never miss a dose.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Attend all specialist clinic appointments and track outcomes',
            type: 'physical',
            description:
              'Consultant appointments, blood tests, lung function tests, growth monitoring. Take written questions, request written summaries, file results.',
            burnoutRisk: 'high',
          },
          {
            title: 'Communicate condition management plan to school in writing',
            type: 'physical',
            description:
              'Individual Healthcare Plan (IHP) filed with school, copy held by class teacher, office, and lunchtime supervisors. Verbal briefings are forgotten.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Coordinate between multiple specialists and GP',
            type: 'mental',
            description:
              'Paediatrician, specialist nurse, dietitian, psychologist, school nurse, GP - the parent is the single thread connecting all professionals. None of them coordinate with each other.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Maintain comprehensive written care plan updated annually',
            type: 'mental',
            description:
              'Medication names, doses, triggers, emergency protocol, emergency contacts, GP details. Reviewed with specialist at every appointment and distributed to all carers.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Manage dietary requirements specific to the condition',
            type: 'physical',
            description:
              'Carbohydrate counting for diabetes, elimination diets for allergies, ketogenic diet for epilepsy. Meal planning complexity multiplies significantly.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage medication supply, prescription renewals, and pharmacy collection',
            type: 'physical',
            description:
              'Never let medication stock fall below 2 weeks supply. Set calendar reminders for prescription renewal. Some medications require special ordering.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage own anxiety and emotional burden of caring for a chronically ill child',
            type: 'mental',
            description:
              'Hypervigilance, guilt, grief for the childhood you expected. Parent mental health support is not optional - it is clinically necessary.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Monitor symptoms daily and maintain health diary',
            type: 'mental',
            description:
              'Peak flow readings, blood glucose logs, seizure diary, food diaries. Specialists make treatment decisions from your data. Incomplete records mean suboptimal treatment.',
            burnoutRisk: 'high',
          },
          {
            title: 'Plan for school trips, sleepovers, and events requiring extra preparation',
            type: 'mental',
            description:
              'Medication packing, emergency briefing for supervising adults, dietary arrangements, activity restrictions. Each event is a planning exercise.',
            burnoutRisk: 'high',
          },
          {
            title: 'Research and apply for Disability Living Allowance if eligible',
            type: 'physical',
            description:
              'DLA for children under 16 with care or mobility needs beyond typical age. Application is lengthy and evidence-based. Apply as early as eligible.',
            burnoutRisk: 'high',
          },
          {
            title: "Support child's emotional response to chronic illness",
            type: 'mental',
            description:
              'Feeling different from peers, treatment fatigue, fear, frustration. Age-appropriate explanation, peer support groups, psychological support if needed.',
            burnoutRisk: 'high',
          },
          {
            title: 'Teach progressive self-management skills as child matures',
            type: 'mental',
            description:
              'By age 10-12, children should begin understanding their condition, recognising symptoms, and participating in management decisions. Gradual handover, not sudden.',
            burnoutRisk: 'high',
          },
          {
            title: 'Train all caregivers on emergency response for the condition',
            type: 'mental',
            description:
              'EpiPen use, glucagon injection, seizure first aid, inhaler technique. Every adult who supervises the child must be trained and confident.',
            burnoutRisk: 'critical',
          },
        ],
      },
      {
        id: 'tpl-3-4',
        name: 'Dental Health Management (Children)',
        frequency: 'Bi-annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Assess and limit sugar intake impact on dental health',
            type: 'mental',
            description:
              'Balance dietary freedom with dental health awareness - track juice, sweets, and hidden sugars without creating food anxiety.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Book routine dental check-ups every 6 months',
            type: 'physical',
            description:
              'Book well in advance for after-school slots - daytime appointments mean school absence and work disruption.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage orthodontic appointments and compliance',
            type: 'physical',
            description:
              'Braces, retainers, aligners all require regular appointments and daily compliance monitoring - non-compliance extends treatment and cost.',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor brushing technique and duration daily',
            type: 'physical',
            description:
              'Children under 8 cannot brush effectively alone - supervise twice daily, managing resistance without creating negative associations.',
            burnoutRisk: 'high',
          },
          {
            title: 'Track tooth loss and permanent tooth eruption',
            type: 'mental',
            description:
              'Note which teeth have been lost and when - orthodontic assessment timing depends on eruption patterns.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-3-5',
        name: 'Developmental Milestone Monitoring',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Discuss observations openly with co-parent',
            type: 'mental',
            description:
              'Both adults must hold the developmental picture of each child  one parent minimising concerns raised by the other is a significant risk',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain working knowledge of age-appropriate milestones per child',
            type: 'mental',
            description:
              "Know what is typical for each child's current age across domains: speech, motor, social, emotional, cognitive  per credible clinical sources",
            burnoutRisk: 'high',
          },
          {
            title: 'Navigate referral process and waitlist management',
            type: 'mental',
            description:
              'Chase referrals actively; understand NHS vs. private pathways; track referral status; escalate through PALS if delayed',
            burnoutRisk: 'high',
          },
          {
            title: 'Observe and track any deviations or delays',
            type: 'mental',
            description:
              'Track persistent patterns across weeks and months, not isolated moments  is the gap widening, stable, or closing?',
            burnoutRisk: 'high',
          },
          {
            title: 'Raise concerns with GP or paediatrician at the appropriate threshold',
            type: 'physical',
            description:
              "Articulate concerns clearly with documented examples; push back on 'wait and see' if instinct says more urgency is warranted",
            burnoutRisk: 'high',
          },
          {
            title: 'Research and implement home-based support strategies',
            type: 'mental',
            description:
              'Evidence-based at-home activities to support identified areas: speech games, fine motor tasks, social play practice',
            burnoutRisk: 'high',
          },
          {
            title: 'Update school on any developmental concerns affecting learning',
            type: 'mental',
            description:
              'Ensure class teacher and SENCO are aware of any concerns; request school observations as supporting evidence for referrals',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-3-6',
        name: 'Growth & Nutrition Monitoring',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Address fussy eating with structured approach',
            type: 'mental',
            description:
              'Repeated low-pressure exposure to rejected foods over 10-15 attempts. Forcing creates aversion. Patience and consistency are key.',
            burnoutRisk: 'high',
          },
          {
            title: 'Assess dietary variety and nutritional balance',
            type: 'mental',
            description:
              'Track food groups consumed across a typical week - identify persistent gaps in vegetables, protein, dairy, or iron-rich foods.',
            burnoutRisk: 'high',
          },
          {
            title: 'Discuss growth concerns with GP if trajectory changes',
            type: 'physical',
            description:
              'A single measurement means little. A trend across 3+ measurements showing percentile crossing warrants investigation.',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor hydration habits',
            type: 'mental',
            description:
              'Children rarely self-regulate water intake - track daily fluid consumption and ensure water bottles are filled and sent to school.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Review vitamin and supplement needs seasonally',
            type: 'mental',
            description:
              'Vitamin D in winter, iron for restricted diets - assess supplementation needs and stock appropriately.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Track height and weight on growth percentile charts',
            type: 'physical',
            description:
              'Measure quarterly and plot on age-appropriate charts - sudden changes in percentile trajectory warrant GP discussion.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-3-7',
        name: 'Head Lice Prevention & Treatment',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: "Check children's hair weekly during school term",
            type: 'physical',
            description:
              'Use a nit comb on conditioned hair weekly. Early detection prevents household-wide infestation.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Notify school and close contacts',
            type: 'mental',
            description:
              'Inform the school and parents of close friends. Social stigma makes this uncomfortable but failure to notify perpetuates the cycle.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Stock treatment supplies before infestation occurs',
            type: 'physical',
            description:
              'Nit comb, conditioner, treatment lotion kept in bathroom at all times. Running to pharmacy mid-infestation adds stress.',
            burnoutRisk: 'low',
          },
          {
            title: 'Teach older children to self-check and report promptly',
            type: 'mental',
            description:
              'Age 8+ can learn to identify itching and report. Early self-reporting reduces household spread and treatment burden.',
            burnoutRisk: 'low',
          },
          {
            title: 'Treat confirmed infestation with correct protocol',
            type: 'physical',
            description:
              'Wet combing every 3-4 days for 2 weeks, or apply medicated lotion following instructions exactly. Incomplete treatment causes re-infestation.',
            burnoutRisk: 'high',
          },
          {
            title: 'Wash bedding and check all family members',
            type: 'physical',
            description:
              'Hot wash pillowcases, check every family member. A single untreated household member will reinfest everyone.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-3-8',
        name: 'Routine Paediatric Check-Ups',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Attend appointment and advocate for adequate discussion time',
            type: 'physical',
            description:
              'Book a longer appointment slot if multiple concerns; bring written list; do not leave without covering every item',
            burnoutRisk: 'high',
          },
          {
            title: 'Book appointment 46 weeks in advance',
            type: 'physical',
            description:
              'Paediatric appointment availability is limited; booking well ahead ensures you get a suitable time rather than a gap appointment',
            burnoutRisk: 'high',
          },
          {
            title: 'Chase referrals proactively if not actioned within 2 weeks',
            type: 'mental',
            description:
              'NHS referral systems do not self-manage  chase if acknowledgment letter not received within 2 weeks of referral',
            burnoutRisk: 'high',
          },
          {
            title: 'File results and update household health records',
            type: 'mental',
            description:
              "Store all test results, growth charts, and clinical letters in each child's health file; note next review date",
            burnoutRisk: 'high',
          },
          {
            title: 'Prepare a health summary for each child before appointment',
            type: 'mental',
            description:
              'Document since last visit: height, weight, sleep quality, appetite, behaviour changes, any parental concerns however small',
            burnoutRisk: 'high',
          },
          {
            title: 'Process and action any referrals or recommendations',
            type: 'mental',
            description:
              'Understand every referral, screening result, and action item before leaving; ask for written summary if complex',
            burnoutRisk: 'high',
          },
          {
            title: 'Track next scheduled check-up date per child',
            type: 'mental',
            description:
              "Maintain awareness of recommended check-up schedule per child's age  not all health systems auto-send reminders",
            burnoutRisk: 'high',
          },
          {
            title: 'Write a list of questions and concerns to bring',
            type: 'mental',
            description:
              'Prepare written questions  GP and paediatric appointments are short and move fast; unwritten concerns are forgotten under time pressure',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-3-9',
        name: 'Skin & Sun Care Management',
        frequency: 'Seasonal',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Apply sunscreen before school during summer term',
            type: 'physical',
            description:
              'SPF 30+ applied 20 minutes before outdoor play. Most schools cannot apply sunscreen - it must be done at home before departure.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage eczema or sensitive skin routines daily',
            type: 'physical',
            description:
              'Emollient application twice daily minimum, avoiding triggers, managing flare-ups with prescribed treatments.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage insect bite reactions and prevention',
            type: 'physical',
            description:
              'Antihistamine cream, insect repellent for outdoor events, awareness of allergic reactions to stings requiring emergency response.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Monitor moles and skin changes at bath time',
            type: 'mental',
            description:
              'New moles, changes in existing marks, persistent rashes - note and discuss with GP at next appointment.',
            burnoutRisk: 'low',
          },
          {
            title: 'Provide sun hat and UV-protective clothing for outdoor events',
            type: 'physical',
            description:
              "Sports day, school trips, playground time - send appropriate sun protection items labelled with the child's name.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Send labelled sunscreen to school for reapplication',
            type: 'physical',
            description:
              'Full-day summer events and sports days require reapplication. Some schools allow self-application from age 7+ with named product.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-3-10',
        name: 'Sleep Health Management (Children)',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Coordinate nap schedules with nursery and childcare',
            type: 'mental',
            description:
              'Inconsistent nap timing between home and nursery disrupts night sleep. Communicate and align approach.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Ensure bedroom environment supports good sleep',
            type: 'physical',
            description:
              'Room temperature 16-20°C, blackout blinds, minimal noise, no screens in bedroom. Each factor measurably affects sleep quality.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Establish and maintain age-appropriate bedtimes',
            type: 'mental',
            description:
              'NHS recommended hours: 3-5yr = 11-13hrs, 6-12yr = 9-12hrs. Bedtime should work backward from required wake time.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage nighttime fears and anxiety age-appropriately',
            type: 'mental',
            description:
              'Nightlights, comfort objects, monster spray, door-open policy - find what works for each child without creating dependencies that escalate.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Monitor sleep quality and nighttime waking patterns',
            type: 'mental',
            description:
              'Night terrors, bedwetting, sleep walking, persistent difficulty falling asleep - track frequency and consult GP if patterns emerge.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-3-11',
        name: 'Therapy & Specialist Appointments',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Attend and actively participate in the session',
            type: 'physical',
            description:
              'Take structured notes; understand every home practice instruction; ask the therapist to demonstrate anything unclear',
            burnoutRisk: 'high',
          },
          {
            title: 'Brief school on therapy programme for consistency',
            type: 'mental',
            description:
              'Ensure school implements similar strategies to home where possible  consistency across environments dramatically improves outcomes',
            burnoutRisk: 'high',
          },
          {
            title: 'Execute daily home practice programme between sessions',
            type: 'physical',
            description:
              "Daily therapeutic practice between sessions is typically the majority of the programme's benefit  missing it wastes the appointment cost",
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain a master schedule for all therapy appointments',
            type: 'mental',
            description:
              'Speech therapy, OT, physio, CAMHS, dietitian  each has its own booking system, frequency requirement, and cancellation policy',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage insurance authorisation, NHS funding, and re-referrals',
            type: 'mental',
            description:
              'Track session limits, re-authorisation windows, appeal rights if provision is refused  this requires active navigation, not passive waiting',
            burnoutRisk: 'high',
          },
          {
            title: 'Prepare child for each appointment',
            type: 'mental',
            description:
              'Brief child on what will happen; manage pre-appointment anxiety; ensure they have eaten and are regulated before the session',
            burnoutRisk: 'high',
          },
          {
            title: 'Track progress and communicate observations to therapist',
            type: 'mental',
            description:
              'Report back at each session what is working, what is not, what you have noticed  this calibration is essential for programme adjustment',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-3-12',
        name: 'Vision and Hearing Checks',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Act on prescriptions: glasses, lenses, hearing aids',
            type: 'physical',
            description:
              "Purchase, fit, and maintain any prescribed aids; manage child's resistance to wearing; brief school on requirement",
            burnoutRisk: 'medium',
          },
          {
            title: 'Book appointments and prepare child',
            type: 'physical',
            description:
              'Optometrist for vision; GP or audiologist for hearing concerns; prepare child for what will happen to reduce resistance',
            burnoutRisk: 'medium',
          },
          {
            title: 'Ensure school vision and hearing screening is completed',
            type: 'mental',
            description:
              'Schools conduct screening but results may not be communicated proactively. Follow up with school nurse for outcomes.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Observe child for squinting, head tilting, or sitting too close to screens',
            type: 'mental',
            description:
              'Behavioural indicators of vision problems are often subtle. Track observations over weeks before dismissing as habit.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Store prescription and update health records',
            type: 'mental',
            description:
              'File all clinical records; note next review date; update school health information',
            burnoutRisk: 'medium',
          },
          {
            title: 'Track when each child is next due for vision/hearing screen',
            type: 'mental',
            description:
              'School screening is not always available or reliable  book independent optometrist and audiology checks per recommended intervals',
            burnoutRisk: 'medium',
          },
        ],
      },
    ],
  },
  {
    id: 4,
    name: 'Childcare - Clothing & Gear',
    icon: '👕',
    tasks: [
      {
        id: 'tpl-4-0',
        name: 'Car Seat & Safety Gear Lifecycle',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Check for recalls on all car safety equipment',
            type: 'mental',
            description:
              'Register seat with manufacturer for recall alerts; check DVSA recall database annually  recalled equipment must be replaced even if it looks fine',
            burnoutRisk: 'high',
          },
          {
            title: 'Decommission expired or recalled car seats correctly',
            type: 'mental',
            description:
              'Car seats expire (typically 610 years from manufacture); cannot safely be re-sold or passed on  decommission by cutting straps and labelling to prevent reuse',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain bikes: seasonal safety check',
            type: 'physical',
            description:
              'Before each cycling season: brakes, tyre pressure, chain, reflectors, helmet fit  adjust saddle height as child grows',
            burnoutRisk: 'medium',
          },
          {
            title: 'Purchase and install new car seat correctly',
            type: 'physical',
            description:
              'Install per manufacturer instructions; request retailer fitting-check service; incorrect installation is life-threatening  this is not a task to rush',
            burnoutRisk: 'high',
          },
          {
            title: 'Replace helmets after any impact event',
            type: 'mental',
            description:
              'Helmets must be replaced after any significant impact even with no visible damage  the foam compression that protects is invisible',
            burnoutRisk: 'high',
          },
          {
            title: 'Research and purchase sports/outdoor gear proactively',
            type: 'mental',
            description:
              'Buy helmets, shin pads, sports shoes, boots before the child has outgrown the current ones  not the week the season begins',
            burnoutRisk: 'medium',
          },
          {
            title: 'Research seat upgrade options 46 weeks before threshold reached',
            type: 'mental',
            description:
              'Car seat research is time-intensive: safety ratings, harness vs. high-back booster, compatibility with car model, installation method',
            burnoutRisk: 'high',
          },
          {
            title: 'Track weight, height, and age thresholds for each car seat',
            type: 'mental',
            description:
              'Car seat safety is weight/height dependent, not age  check thresholds quarterly for fast-growing children. Rearward-facing as long as possible',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-4-1',
        name: 'Rain & Cold Weather Gear Management',
        frequency: 'Seasonal',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Ensure every child has functioning waterproof coat and trousers',
            type: 'physical',
            description:
              'Check waterproofing still works (water should bead, not soak). Re-proof or replace annually. A wet child is a miserable, ill child.',
            burnoutRisk: 'high',
          },
          {
            title: 'Ensure high-visibility and reflective elements on winter clothing',
            type: 'physical',
            description:
              'Children walking to school in dark winter mornings need reflective strips or hi-vis jackets. Visibility saves lives near traffic.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Ensure school has spare change of clothes for each child',
            type: 'physical',
            description:
              'Labelled spare clothes bag at school for accidents, mud, or rain. Check contents fit at start of each term.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain Wellington boots in correct sizes',
            type: 'physical',
            description:
              'Wellies are needed for school, forest school, muddy weekends. Check fit at start of autumn - feet grow over summer.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Stock appropriate gloves, hats, and scarves before winter',
            type: 'physical',
            description:
              'Children lose gloves at an extraordinary rate. Buy in multiples and attach with clips. Label everything.',
            burnoutRisk: 'medium',
          },
          {
            title: "Waterproof and maintain children's school shoes",
            type: 'physical',
            description:
              'Apply waterproofing spray weekly in wet months. Dry shoes properly overnight - stuffed with newspaper if very wet.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-4-2',
        name: 'School Uniform Management & Labelling',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Check school uniform specification for any changes',
            type: 'mental',
            description:
              "Schools occasionally update or add uniform items  never assume last year's list applies; download the current year's requirements",
            burnoutRisk: 'medium',
          },
          {
            title: 'Establish a weekly uniform prep routine',
            type: 'mental',
            description:
              'System design: clean uniform must always be available for Monday morning  requires alignment with laundry cycle discipline',
            burnoutRisk: 'medium',
          },
          {
            title: 'Inventory current uniform stock and identify gaps',
            type: 'physical',
            description:
              'Count and inspect every item: fading, shrinking, holes, grown-out-of  school uniform is a consumable, not a static wardrobe',
            burnoutRisk: 'medium',
          },
          {
            title: 'Label all items before first wear',
            type: 'physical',
            description:
              'Name label inside every garment, shoe, bag, lunchbox, water bottle, PE kit item, and jacket  lost labelled items are often returned; unlabelled items disappear',
            burnoutRisk: 'medium',
          },
          {
            title: 'Purchase correct items in appropriate sizes (size-up strategy)',
            type: 'physical',
            description:
              'Buy at end of prior school year for better availability and often lower prices; size slightly up for fast-growing children',
            burnoutRisk: 'medium',
          },
          {
            title: 'Replace lost items promptly before deficit compounds',
            type: 'mental',
            description:
              'Missing one jumper + one pair of trousers quickly spirals  replace promptly rather than managing a shrinking supply',
            burnoutRisk: 'medium',
          },
          {
            title: 'Research uniform supplier options and compare pricing',
            type: 'mental',
            description:
              'School-branded items vs. generic supermarket; embroidered vs. iron-on badge; price per item vs. durability tradeoff',
            burnoutRisk: 'medium',
          },
          {
            title: 'Visit school lost property regularly',
            type: 'physical',
            description:
              'Monthly visit to school lost property; retrieve items even if not labelled; return found items from other families',
            burnoutRisk: 'low',
          },
        ],
      },
      {
        id: 'tpl-4-3',
        name: 'Seasonal Wardrobe Rotation & Sizing',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Coordinate hand-me-downs between siblings or friends',
            type: 'physical',
            description:
              'Sort, wash, store, and retrieve passed-down clothing. Label boxes by size and season. Track who gave what for thank-you notes.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Create a category gap list per child',
            type: 'mental',
            description:
              'Structured list: 3x trousers, 5x long-sleeve tops, 2x jumpers, 1x waterproof coat  prevents over-buying some items and missing others',
            burnoutRisk: 'medium',
          },
          {
            title: 'Donate or sell outgrown items in good condition',
            type: 'physical',
            description:
              'Sort items for charity, resale, or disposal; bag, label, and physically deliver to destination  not left in the boot of the car',
            burnoutRisk: 'low',
          },
          {
            title: 'Manage hand-me-down pipeline between siblings',
            type: 'mental',
            description:
              'Track what to retain for younger siblings vs. donate vs. discard; label storage by size and child; update as children grow',
            burnoutRisk: 'medium',
          },
          {
            title: 'Purchase replacements within budget and quality targets',
            type: 'physical',
            description:
              'Buy, wash before first wear, try on to verify fit  returns are far more common than expected; keep tags on until confirmed fit',
            burnoutRisk: 'medium',
          },
          {
            title: 'Research and compare prices across retailers before purchasing',
            type: 'mental',
            description:
              "Children's clothing is expensive and quickly outgrown. Compare supermarket, online, and second-hand options before buying.",
            burnoutRisk: 'medium',
          },
          {
            title: "Research brands and sizes appropriate for each child's body type",
            type: 'mental',
            description:
              "Children's sizing is inconsistent across brands  know which brands run true to size, which run small, which are durable vs. disposable",
            burnoutRisk: 'medium',
          },
          {
            title: 'Schedule wardrobe audit 4 weeks before each season change',
            type: 'mental',
            description:
              'Seasonal clothing gaps are expensive to fix urgently  plan the audit before the season arrives, not when the child is cold',
            burnoutRisk: 'medium',
          },
          {
            title: 'Store out-of-season clothing cleanly and accessibly',
            type: 'physical',
            description:
              'Wash everything before storage; pack by size and season; label bags clearly; store in low-humidity, accessible location',
            burnoutRisk: 'medium',
          },
          {
            title: 'Try all stored items on each child before the season begins',
            type: 'physical',
            description:
              'Sizes change between seasons  never assume stored items still fit; try everything on before the weather requires it',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-4-4',
        name: 'Swimming & Sports Kit Management',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Maintain complete swimming kit packed and ready',
            type: 'physical',
            description:
              'Costume, goggles, towel, swim cap, bag - check for missing or outgrown items weekly during swimming term. Forgotten kit means missed lesson.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage gum shield fitting and replacement for contact sports',
            type: 'physical',
            description:
              'Boil-and-bite guards need refitting as teeth change. Custom-fitted guards from dentist offer better protection for regular players.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Replace sports equipment as children grow',
            type: 'physical',
            description:
              'Football boots, shin guards, cricket pads - all sized items need seasonal review. Ill-fitting safety equipment is dangerous.',
            burnoutRisk: 'high',
          },
          {
            title: 'Stock and label PE kit for all required sports',
            type: 'physical',
            description:
              'Indoor PE kit, outdoor PE kit, football boots, shin guards, gum shield - requirements vary by sport and season.',
            burnoutRisk: 'high',
          },
          {
            title: 'Track school PE timetable changes each half-term',
            type: 'mental',
            description:
              'Indoor vs outdoor PE, swimming blocks, sports day preparation - requirements change and the kit must match.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Wash sports kit same-day to prevent odour and bacteria',
            type: 'physical',
            description:
              'Sweaty sports kit left in a bag for 3 days becomes unwearable. Establish a same-day wash routine.',
            burnoutRisk: 'medium',
          },
        ],
      },
    ],
  },
  {
    id: 5,
    name: 'Childcare - Education & Activities',
    icon: '📚',
    tasks: [
      {
        id: 'tpl-5-0',
        name: 'Extracurricular Activity Scheduling',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: "Assess each child's interest and capacity for activities",
            type: 'mental',
            description:
              'Balance enrichment with recovery time  over-scheduled children show anxiety, irritability, and resistance; monitor signs and adjust',
            burnoutRisk: 'high',
          },
          {
            title: 'Build kit and equipment readiness per activity',
            type: 'physical',
            description:
              'Ensure correct kit is clean, correctly fitted, and in the bag the night before each session  do not leave to morning',
            burnoutRisk: 'high',
          },
          {
            title: 'Complete registration forms and pay term fees on time',
            type: 'physical',
            description:
              'Submit registration; make term payments; note cancellation policy and pro-rata refund terms',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage competition entries, tournaments, and performances',
            type: 'physical',
            description:
              'Additional logistics for competitive events: travel, entry fees, kit, timing, sibling logistics, hotel if overnight',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage transport to and from each activity',
            type: 'physical',
            description:
              'Drive, walk, or coordinate carpool; account for multiple children with different activity schedules on the same evening',
            burnoutRisk: 'high',
          },
          {
            title: "Monitor the child's engagement and enjoyment over time",
            type: 'mental',
            description:
              'Notice if enthusiasm is waning over multiple weeks; initiate honest conversation before paying for another full term of something the child dreads',
            burnoutRisk: 'high',
          },
          {
            title: 'Research available activities each term',
            type: 'mental',
            description:
              "Investigate new and returning activities: availability, cost, distance, coach quality, peer group, alignment with child's interests",
            burnoutRisk: 'high',
          },
          {
            title: 'Track registration opening dates and waiting lists',
            type: 'mental',
            description:
              'Popular activities fill within 2448 hours of booking opening; maintain a calendar alert for each registration date',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-5-1',
        name: 'Homework Supervision & Academic Support',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Check homework requirements and deadlines each day',
            type: 'mental',
            description:
              'Review planner or school app; children do not reliably self-report homework  adult monitoring is required through at least age 10',
            burnoutRisk: 'high',
          },
          {
            title: 'Contact teacher proactively when patterns of struggle emerge',
            type: 'mental',
            description:
              'Frame contact as collaborative rather than complainant; provide specific observations; offer to discuss strategies at home',
            burnoutRisk: 'high',
          },
          {
            title: 'Create a consistent homework environment free from distractions',
            type: 'physical',
            description:
              'Dedicated desk or table area, good lighting, no screens, required materials available. The environment determines homework quality.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Create and protect a daily homework window',
            type: 'mental',
            description:
              'Designate consistent time: after snack and decompression, before dinner. Protect from screen time, activities, and sibling conflict',
            burnoutRisk: 'high',
          },
          {
            title: 'Listen to reading and sign the reading record',
            type: 'physical',
            description:
              'Daily reading (510 mins minimum); write a brief comment in the reading record; ensure book is in bag for the morning',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage homework-related meltdowns without escalation',
            type: 'mental',
            description:
              'Tiredness, frustration, and difficulty create emotional responses to homework. Remain calm, offer scaffolding not answers, and know when to stop.',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor academic progress across subjects over time',
            type: 'mental',
            description:
              'Track patterns of difficulty across weeks and months; initiate teacher contact before confidence erodes and gaps become entrenched',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor completion and quality before packing into bag',
            type: 'physical',
            description:
              'Check homework is actually done and legible before it goes back in the bag  teacher frustration from incomplete work reflects on the family',
            burnoutRisk: 'medium',
          },
          {
            title: 'Provide scaffolded support without over-helping',
            type: 'mental',
            description:
              "Distinguish 'stuck and needs guidance' from 'avoidant and needs a boundary'  both require a different response. Over-helping degrades learning",
            burnoutRisk: 'high',
          },
          {
            title: 'Set up the physical environment for concentration',
            type: 'physical',
            description:
              'Clear workspace, correct materials available, ambient noise appropriate, sibling distraction minimised',
            burnoutRisk: 'medium',
          },
          {
            title: 'Support school projects: materials, timelines, and research',
            type: 'physical',
            description:
              "Large school projects need parental logistics support  buy materials, access references, manage the 3-week timeline so it doesn't collapse into a Sunday-night panic",
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-5-2',
        name: 'Reading & Literacy Support at Home',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Listen to child read for 10-15 minutes daily',
            type: 'physical',
            description:
              'Consistent daily reading practice is the single most impactful educational support a parent can provide - but it competes with every other evening task.',
            burnoutRisk: 'high',
          },
          {
            title: 'Model reading behaviour as an adult',
            type: 'mental',
            description:
              'Children who see adults reading for pleasure are more likely to read voluntarily. Read visibly, not just on devices.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Rotate library books and manage library card',
            type: 'physical',
            description:
              'Regular library visits maintain reading variety and reduce book costs - but require scheduling, returns tracking, and managing fines.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Select age-appropriate reading material that matches interests',
            type: 'mental',
            description:
              "Finding books that engage a reluctant reader requires knowledge of the child's current interests, reading level, and available titles.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Support spelling and phonics practice aligned with school method',
            type: 'mental',
            description:
              'Schools use specific phonics programmes. Using a different method at home creates confusion. Ask the teacher which approach to follow.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Write in the reading record or home-school diary',
            type: 'physical',
            description:
              'Schools expect written confirmation of home reading - a brief comment on fluency, comprehension, or enjoyment.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-5-3',
        name: 'School Communication Management',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Act on time-sensitive items on the day of receipt',
            type: 'physical',
            description:
              'Permission slips, payment requests, costume days, trip requirements, consent forms  missing these has direct social consequences for the child',
            burnoutRisk: 'high',
          },
          {
            title: 'Attend all parent evenings and prepare for them',
            type: 'physical',
            description:
              "Review child's recent work before attending; prepare specific questions; take written notes; implement any agreed actions at home",
            burnoutRisk: 'high',
          },
          {
            title: 'Complete and update all school admin forms annually',
            type: 'physical',
            description:
              'Emergency contacts, medical information, photo consent, collection authorisation  forms are re-issued annually and must be reviewed, not just auto-signed',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain relationship with class teacher',
            type: 'mental',
            description:
              "Brief the teacher on significant family events that may affect the child's behaviour (new sibling, bereavement, separation, illness at home)",
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor all school communication channels daily',
            type: 'mental',
            description:
              'School apps, email, paper letters, WhatsApp parent groups, reading diaries  this is a real and sustained daily cognitive overhead during term time',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor and action school fund and event requests',
            type: 'physical',
            description:
              'Fundraising, school trips, photos, book fairs, non-uniform days, charity events  each requires a response, payment, or permission',
            burnoutRisk: 'medium',
          },
          {
            title: 'Track school INSET days and non-uniform days',
            type: 'mental',
            description:
              'INSET days are not always prominently flagged  add to household calendar on the day the term letter arrives, not when the child arrives at an empty school',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-5-4',
        name: 'School Event & Performance Participation',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: "Attend parents' evenings and record action points",
            type: 'physical',
            description:
              'Both adults should attend if possible. Take notes, agree follow-up actions, communicate with child appropriately.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage school trip permissions, payments, and packed lunches',
            type: 'physical',
            description:
              'Return permission slips on time, pay via school system, prepare appropriate packed lunch and ensure correct clothing for the trip.',
            burnoutRisk: 'high',
          },
          {
            title: 'Prepare costumes or materials for school performances',
            type: 'physical',
            description:
              'Costume requests often arrive with minimal notice. Stock basic craft supplies and costume items to respond quickly.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Track school event dates and preparation requirements',
            type: 'mental',
            description:
              "Nativity play, sports day, school trips, parents' evenings, assemblies, cake sales - each requires different preparation and schedule adjustment.",
            burnoutRisk: 'high',
          },
          {
            title: 'Volunteer for school events equitably with other families',
            type: 'mental',
            description:
              'The same parents always volunteer. Contribute fairly without overcommitting. One event per term is sustainable.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-5-5',
        name: 'School Transition & Admissions Management',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Attend open days and parent information evenings',
            type: 'physical',
            description:
              'Visit multiple schools, take notes, compare facilities and ethos - this is a multi-week commitment alongside normal household operations.',
            burnoutRisk: 'high',
          },
          {
            title: 'Complete and submit applications before deadlines',
            type: 'physical',
            description:
              'Application forms, supporting documents, proof of address, supplementary forms for faith schools - missing a deadline has irreversible consequences.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Manage waiting lists and appeal processes if needed',
            type: 'mental',
            description:
              'Rejection requires immediate decision: accept alternative, join waiting list, or appeal. Each path has its own administrative burden and emotional cost.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Prepare child emotionally for school transition',
            type: 'mental',
            description:
              'Visit new school, read transition books, arrange playdates with future classmates - emotional preparation reduces September anxiety.',
            burnoutRisk: 'high',
          },
          {
            title: 'Purchase complete new uniform and equipment list',
            type: 'physical',
            description:
              'New school means full new kit - uniform, PE kit, stationery, bag, shoes, coat - budget and purchase before summer rush depletes stock.',
            burnoutRisk: 'high',
          },
          {
            title: 'Research school options 12-18 months before transition',
            type: 'mental',
            description:
              'Primary to secondary, nursery to reception - research catchment areas, Ofsted ratings, open days, and application deadlines well in advance.',
            burnoutRisk: 'critical',
          },
        ],
      },
    ],
  },
  {
    id: 6,
    name: 'Childcare - Social & Emotional',
    icon: '❤️',
    tasks: [
      {
        id: 'tpl-6-0',
        name: 'Behaviour Management & Boundaries',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Maintain unified approach with co-parent on all behaviour strategies',
            type: 'mental',
            description:
              'If one parent is firm and the other undermines, the strategy fails and the child learns to triangulate. Discuss privately, present unified.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Model emotional regulation as an adult',
            type: 'mental',
            description:
              'Children learn emotional management by watching adults. Losing your temper teaches them that losing your temper is acceptable. Apologise when you fail.',
            burnoutRisk: 'high',
          },
          {
            title: 'Praise effort and process rather than outcome',
            type: 'mental',
            description:
              'Growth mindset language: "you worked really hard on that" rather than "you\'re so clever". This builds resilience and intrinsic motivation.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Respond to challenging behaviour consistently',
            type: 'mental',
            description:
              'Tantrums, defiance, lying, aggression - each requires a consistent, calm response. Inconsistency teaches children that persistence overrides boundaries.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Use natural consequences rather than arbitrary punishments',
            type: 'mental',
            description:
              'Link consequence to behaviour: leave the toy out, it gets put away. Break the screen time rule, lose screen time tomorrow. Logical, not punitive.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-6-1',
        name: 'Cultural & Identity Education',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Address questions about race, gender, and difference age-appropriately',
            type: 'mental',
            description:
              'Children notice difference early. Open, honest, age-appropriate conversations build understanding. Silence teaches children these topics are shameful.',
            burnoutRisk: 'high',
          },
          {
            title: 'Celebrate cultural and religious festivals beyond your own tradition',
            type: 'mental',
            description:
              'Diwali, Eid, Hanukkah, Chinese New Year, Carnival - even brief acknowledgement builds cultural literacy and respect.',
            burnoutRisk: 'low',
          },
          {
            title: 'Expose children to diverse cultures, languages, and perspectives',
            type: 'mental',
            description:
              "Books, food, celebrations, friendships, travel - actively broaden the child's understanding of the world beyond their immediate environment.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Provide books, toys, and media that reflect diversity',
            type: 'physical',
            description:
              'Audit toy box, bookshelf, and screen content for representation. Children internalise what they see as normal.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Support bilingual or heritage language development',
            type: 'mental',
            description:
              'If the family has a second language, consistent exposure requires planning: designated language days, media, family calls.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Teach family heritage and cultural traditions',
            type: 'mental',
            description:
              "Language, recipes, stories, celebrations from the family's cultural background. These become identity anchors as children grow.",
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-6-2',
        name: 'Digital Wellbeing & Online Safety (Children)',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Enforce screen time limits consistently',
            type: 'physical',
            description:
              'Set and enforce daily limits across all devices - consistency is harder than the initial rule-setting.',
            burnoutRisk: 'high',
          },
          {
            title: 'Have age-appropriate conversations about online risks',
            type: 'mental',
            description:
              'Privacy, strangers, content quality, digital footprint - ongoing dialogue, not a single lecture.',
            burnoutRisk: 'high',
          },
          {
            title: 'Model healthy device usage as an adult',
            type: 'mental',
            description:
              'Children mirror adult behaviour - if adults are always on phones, screen time rules feel hypocritical and are harder to enforce.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Monitor messaging and social media interactions',
            type: 'mental',
            description:
              'Age-appropriate oversight of digital communications - watch for cyberbullying, inappropriate contact, and social pressure.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Review content consumed across all devices',
            type: 'mental',
            description:
              'Check browsing history, app usage, YouTube watch history - age-inappropriate content exposure requires calm, educational response.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-6-3',
        name: 'Emotional Check-Ins & Wellbeing Monitoring',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Adjust household triggers to support regulation',
            type: 'mental',
            description:
              'Identify and reduce known triggers: excessive screen time, sleep deficit, dietary patterns, social overload  protect regulatory routines',
            burnoutRisk: 'high',
          },
          {
            title: 'Create space for feelings without rushing to problem-solve',
            type: 'mental',
            description:
              'Emotional coaching requires protected time: sit with the feeling before offering solutions; this is actively resisted by busy schedules and tired parents',
            burnoutRisk: 'critical',
          },
          {
            title: "Discuss each child's emotional state with co-parent weekly",
            type: 'mental',
            description:
              'Both adults must hold the emotional picture of each child  siloed awareness leads to missed patterns and contradictory adult responses',
            burnoutRisk: 'critical',
          },
          {
            title: 'Filter parenting advice and protect family from comparison culture',
            type: 'mental',
            description:
              'Social media, parenting books, well-meaning relatives - the volume of contradictory advice creates anxiety. Choose your approach, commit to it, and filter the rest.',
            burnoutRisk: 'high',
          },
          {
            title: 'Identify persistent emotional or behavioural patterns',
            type: 'mental',
            description:
              'One bad day is noise; three weeks of low mood, aggression, or withdrawal is a signal requiring active investigation and possibly professional input',
            burnoutRisk: 'critical',
          },
          {
            title: 'Model healthy emotional expression and regulation',
            type: 'mental',
            description:
              'Children learn emotional regulation primarily through observation of their parents  adult self-regulation is itself a childcare task',
            burnoutRisk: 'critical',
          },
          {
            title: "Read child's emotional state at daily transition points",
            type: 'mental',
            description:
              'School pick-up, waking, mealtimes, bedtime  these are the emotional windows. The information they reveal is only available to someone paying attention',
            burnoutRisk: 'critical',
          },
          {
            title: 'Seek professional input at the appropriate threshold',
            type: 'physical',
            description:
              "Navigate referral to CAMHS, school counsellor, or private therapist; don't wait for a crisis to establish that there is a problem",
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-6-4',
        name: 'Friendship & Social Skills Development',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Create diverse social opportunities outside school',
            type: 'mental',
            description:
              'Mixed-age groups, community activities, sports  breadth of social exposure builds resilience beyond the school peer group',
            burnoutRisk: 'medium',
          },
          {
            title: 'Liaise with school when social concerns persist',
            type: 'physical',
            description:
              'Contact teacher or pastoral lead; request observation reports; provide context from home; agree a monitoring plan',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor for bullying signs: withdrawal, anxiety, reluctance to attend school',
            type: 'mental',
            description:
              'Know the behavioural indicators of bullying; create a safe reporting environment; escalate quickly if suspected',
            burnoutRisk: 'high',
          },
          {
            title: 'Proactively coach social skills through daily conversation',
            type: 'mental',
            description:
              'Teach conflict resolution, turn-taking, perspective-taking, and repair conversations  in response to real incidents, not abstract lectures',
            burnoutRisk: 'high',
          },
          {
            title: "Stay current with child's peer relationship landscape",
            type: 'mental',
            description:
              'Know the current close friendships, emerging conflicts, social hierarchy dynamics  they shift rapidly in primary school years',
            burnoutRisk: 'high',
          },
          {
            title: 'Support child through exclusion or conflict episodes',
            type: 'mental',
            description:
              "Validate child's experience without demonising the other child or their parents; coach response without dictating it",
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-6-5',
        name: 'Playdate Coordination',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Debrief with child after the playdate',
            type: 'mental',
            description:
              'Check in: did they enjoy it? Any problems? This surfaces social concerns early and models reflective self-reporting',
            burnoutRisk: 'medium',
          },
          {
            title: 'Follow up with the other parent after the playdate',
            type: 'mental',
            description:
              'Brief acknowledgment of a successful playdate maintains the reciprocal social relationship needed for future arrangements',
            burnoutRisk: 'low',
          },
          {
            title: 'Identify the appropriate parent or caregiver to contact',
            type: 'mental',
            description:
              'Navigate the social dynamics of parent relationships  cold-messaging a parent you have never spoken to requires social calibration',
            burnoutRisk: 'high',
          },
          {
            title: 'Initiate and negotiate playdate arrangements',
            type: 'physical',
            description:
              'Message, call, or speak at school gate; agree date, time, duration, location, and supervision model',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage dietary requirements and allergies for visiting child',
            type: 'mental',
            description:
              "Know the visiting child's dietary restrictions; prepare snacks and food that are safe; never assume",
            burnoutRisk: 'high',
          },
          {
            title: 'Prepare home and activities for incoming playdate',
            type: 'physical',
            description:
              'Tidy play space, prepare age-appropriate snacks, have activities and materials available, manage sibling dynamics',
            burnoutRisk: 'medium',
          },
          {
            title: 'Supervise and actively manage playdate dynamics',
            type: 'physical',
            description:
              'Monitor conflict, boredom, and overexcitement; intervene proportionately; allow natural conflict resolution before stepping in',
            burnoutRisk: 'medium',
          },
          {
            title: "Track child's social landscape and current friendships",
            type: 'mental',
            description:
              'Know who the current close friends are, who is causing friction, who has been asked for a playdate and not yet had one',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-6-6',
        name: 'Sibling Conflict Management',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Avoid comparisons between siblings in any context',
            type: 'mental',
            description:
              'Academic, behavioural, sporting comparisons - even positive ones - create rivalry. Celebrate each child individually on their own terms.',
            burnoutRisk: 'high',
          },
          {
            title: 'Create shared positive experiences between siblings',
            type: 'mental',
            description:
              'Deliberately engineer cooperative activities where siblings collaborate rather than compete - builds relationship foundation.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Ensure equitable attention distribution',
            type: 'mental',
            description:
              'Track which child received focused parental attention today - the quiet child is often the one being under-served.',
            burnoutRisk: 'high',
          },
          {
            title: 'Mediate disputes with age-appropriate strategies',
            type: 'mental',
            description:
              'Fair does not mean equal. Each conflict requires assessing context, teaching negotiation skills, and not always intervening immediately.',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor for sustained bullying or power dynamics',
            type: 'mental',
            description:
              'Distinguish between normal sibling friction and patterns of domination, exclusion, or cruelty that require active intervention.',
            burnoutRisk: 'high',
          },
          {
            title: "Protect each child's personal space and possessions",
            type: 'physical',
            description:
              'Shared bedrooms need defined personal zones. Not everything should be shared. Respecting ownership teaches boundaries.',
            burnoutRisk: 'medium',
          },
        ],
      },
    ],
  },
  {
    id: 7,
    name: 'Food & Kitchen - Planning',
    icon: '🍽️',
    tasks: [
      {
        id: 'tpl-7-0',
        name: 'Batch Cooking & Meal Prep Strategy',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Maintain freezer inventory list',
            type: 'physical',
            description:
              'Track what goes in and comes out of the freezer - unlabelled containers become unidentifiable after 2 weeks and get wasted.',
            burnoutRisk: 'low',
          },
          {
            title: 'Plan batch cooking session around weekly schedule',
            type: 'mental',
            description:
              'Identify the best 2-3 hour window for batch prep - usually Sunday afternoon. Plan recipes that freeze well and reheat quickly.',
            burnoutRisk: 'high',
          },
          {
            title: 'Pre-chop vegetables and prepare snack boxes',
            type: 'physical',
            description:
              'Wash, chop, and store vegetables for the week. Prepare fruit and snack portions for lunchboxes - reduces daily morning prep time by 15 minutes.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Prepare and portion freezer meals for busy evenings',
            type: 'physical',
            description:
              'Cook double portions of 2-3 meals. Label with date, contents, and reheating instructions. Rotate stock to prevent freezer waste.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Prepare breakfast components for the week',
            type: 'physical',
            description:
              'Overnight oats, portioned cereal, boiled eggs, smoothie bags - morning breakfast should require assembly, not cooking.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-7-1',
        name: 'Dietary Needs Tracking',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: "Adapt the family diet as children's needs change with age",
            type: 'mental',
            description:
              'A toddler and a 10-year-old have different caloric needs, portion sizes, and texture requirements  the family meal must work across this range',
            burnoutRisk: 'medium',
          },
          {
            title: 'Consult GP or dietitian if dietary concerns persist',
            type: 'physical',
            description:
              'Severe food restriction, nutritional deficiency indicators, feeding difficulties  escalate to professional input rather than managing indefinitely alone',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain a complete, current allergy and intolerance record',
            type: 'mental',
            description:
              'Update immediately when new reactions emerge; communicate all changes to school, holiday clubs, and all caregivers',
            burnoutRisk: 'high',
          },
          {
            title: 'Research and plan dietary variety expansion',
            type: 'mental',
            description:
              'Introduce new vegetables, proteins, and flavour profiles gradually and strategically  dietary variety is a habit built through childhood',
            burnoutRisk: 'medium',
          },
          {
            title: "Track children's nutritional intake against age requirements",
            type: 'mental',
            description:
              'Monitor for adequate iron, calcium, omega-3, fibre, and vitamin D  especially in picky eaters and restricted diets',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-7-2',
        name: 'Pantry, Fridge & Freezer Stock Management',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Conduct stock scan before every shopping trip',
            type: 'mental',
            description:
              'Assess what is running low, what is about to expire, what was bought last week but not used  prevents duplicate purchases and waste',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain a 3-day emergency non-perishable supply',
            type: 'mental',
            description:
              'Keep basic non-perishable backup stock: useful during illness, weather events, or supply disruption. Rotate annually',
            burnoutRisk: 'low',
          },
          {
            title: "Maintain and update a household 'always in stock' list",
            type: 'mental',
            description:
              'Core staples that trigger immediate reorder when low: pasta, rice, tinned tomatoes, stock, nappies, formula, coffee  household-specific',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage freezer contents to prevent frost-burn waste',
            type: 'physical',
            description:
              'Label all freezer items with date; conduct quarterly freezer audit; use oldest items first; defrost freezer annually if required',
            burnoutRisk: 'medium',
          },
          {
            title: 'Monthly deep pantry audit and FIFO rotation',
            type: 'physical',
            description:
              'Move older stock forward; check all expiry dates; discard anything expired; identify patterns of waste or excess purchasing',
            burnoutRisk: 'medium',
          },
          {
            title: 'Organise fridge with use-first hierarchy',
            type: 'physical',
            description:
              'Older items to front; fresh produce stored correctly by type; raw meat on bottom shelf; leftovers dated and at eye level',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-7-3',
        name: 'School Lunchbox Planning',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Account for allergy policies and classroom food bans',
            type: 'mental',
            description:
              'Nut-free, sesame-free, egg-free classrooms - restrictions change when allergic children join. Stay current with school policy.',
            burnoutRisk: 'high',
          },
          {
            title: 'Clean and inspect lunchbox and water bottle daily',
            type: 'physical',
            description:
              'Mould grows in water bottles within 48 hours if not cleaned properly - disassemble lids and seals for thorough cleaning.',
            burnoutRisk: 'low',
          },
          {
            title: 'Monitor what returns uneaten and adjust accordingly',
            type: 'mental',
            description:
              'If the same item comes back untouched 3 days running, change it. Wasted food in lunchboxes is wasted money and nutrition.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Plan balanced lunchbox contents meeting school policy',
            type: 'mental',
            description:
              'Nut-free, no sweets, balanced nutrition, foods the child will actually eat - navigate restrictions while maintaining variety.',
            burnoutRisk: 'high',
          },
          {
            title: 'Prepare lunchbox the evening before',
            type: 'physical',
            description:
              'Assemble main, snack, fruit, and drink the night before. Morning lunchbox assembly under time pressure produces poor nutrition.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Rotate lunchbox contents to prevent food fatigue',
            type: 'mental',
            description:
              'Children who get the same lunch daily start refusing to eat it - maintain a 2-week rotation of accepted options.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-7-4',
        name: 'Special Occasion & Event Catering',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Cater for multiple dietary requirements at family gatherings',
            type: 'mental',
            description:
              'Vegetarian uncle, coeliac cousin, toddler food, nut allergy child - one meal becomes four parallel preparations.',
            burnoutRisk: 'high',
          },
          {
            title: 'Coordinate dish contributions when hosting or attending potlucks',
            type: 'mental',
            description:
              'Who brings what, avoiding duplicates, managing transport of hot/cold food. Communication prevents 6 salads and no main course.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Order specialist or bulk items in advance for events',
            type: 'physical',
            description:
              'Turkey, special cakes, specific wines, dietary alternatives - popular items sell out. Order early.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Plan cooking timeline working backward from serving time',
            type: 'mental',
            description:
              "A Christmas dinner requires 3-day preparation timeline. Without backward planning, the turkey isn't ready when guests arrive.",
            burnoutRisk: 'high',
          },
          {
            title: 'Plan menus for family celebrations and holidays',
            type: 'mental',
            description:
              'Christmas dinner, birthday meals, Easter, religious celebrations - each requires menu planning, shopping lists, and timing plans.',
            burnoutRisk: 'high',
          },
          {
            title: 'Stock non-perishable event supplies well in advance',
            type: 'physical',
            description:
              'Crackers, candles, napkins, foil, cling film, bin bags - running out mid-event preparation requires an emergency shop.',
            burnoutRisk: 'low',
          },
        ],
      },
      {
        id: 'tpl-7-5',
        name: 'Weekly Meal Planning',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Account for all household dietary requirements',
            type: 'mental',
            description:
              "Allergies, intolerances, preferences, growth nutritional needs, school lunchbox allergen rules  the mental model of 'who can eat what' is a significant invisible layer",
            burnoutRisk: 'high',
          },
          {
            title: 'Account for evenings when cooking time is limited',
            type: 'mental',
            description:
              'Late collection days, activity nights, solo-parent evenings - plan quick meals or defrost batch-cooked meals for these slots specifically.',
            burnoutRisk: 'high',
          },
          {
            title: 'Audit the fridge and freezer before planning',
            type: 'mental',
            description:
              'Identify use-first items, expiry dates, frozen protein available  plan around what already exists before generating a shopping list',
            burnoutRisk: 'high',
          },
          {
            title: 'Balance nutritional content across 7 dinners',
            type: 'mental',
            description:
              'Rotate protein sources, include adequate vegetables, maintain iron and calcium for growing children  this is nutrition planning, not just recipe selection',
            burnoutRisk: 'high',
          },
          {
            title: 'Check the household schedule for the week ahead',
            type: 'mental',
            description:
              'Late work nights, sports evenings, playdates, and early school pick-ups require different meal complexity levels  plan meals to match',
            burnoutRisk: 'high',
          },
          {
            title: 'Communicate the plan to all cooking-capable household adults',
            type: 'mental',
            description:
              'The plan only functions if both adults know it  post on fridge or shared app; brief verbally if complex',
            burnoutRisk: 'high',
          },
          {
            title: 'Draft 7-day dinner plan and lunch plan',
            type: 'mental',
            description:
              'Concrete daily plan including at least 2 batch/quick meals for high-stress evenings; include at least 1 new recipe per week for dietary variety',
            burnoutRisk: 'high',
          },
          {
            title: 'Generate a consolidated shopping list from the meal plan',
            type: 'mental',
            description:
              'Map each recipe to ingredients; subtract items already in stock; organise list by store section for efficient shopping',
            burnoutRisk: 'high',
          },
          {
            title: 'Plan meals that produce useful leftovers for next-day lunches',
            type: 'mental',
            description:
              'Roast chicken becomes sandwich filling, curry becomes lunch portions. Intentional leftover planning reduces food waste and lunch prep time.',
            burnoutRisk: 'medium',
          },
          {
            title: "Review last week's waste to refine this week's plan",
            type: 'mental',
            description:
              'What was consistently left uneaten? What was wasted? Feed directly into plan adjustments  food waste is always a planning failure, not a shopping failure',
            burnoutRisk: 'high',
          },
        ],
      },
    ],
  },
  {
    id: 8,
    name: 'Food & Kitchen - Execution',
    icon: '🍳',
    tasks: [
      {
        id: 'tpl-8-0',
        name: 'Daily Cooking & Meal Preparation',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Adapt meals for different age groups simultaneously',
            type: 'mental',
            description:
              'Baby food, toddler portions, older child preferences, adult meals - one cooking session often produces 2-3 meal variations.',
            burnoutRisk: 'high',
          },
          {
            title: 'Batch cook when schedule allows  double quantities',
            type: 'physical',
            description:
              '30 extra minutes now saves 30 minutes on a future crisis evening  invest in batch cooking when the schedule is lighter',
            burnoutRisk: 'medium',
          },
          {
            title: 'Clean cooking surfaces and utensils during and after cooking',
            type: 'physical',
            description:
              'Clean as you go; post-meal kitchen clean-down: surfaces wiped, utensils washed, hob and splashbacks cleaned',
            burnoutRisk: 'high',
          },
          {
            title: 'Defrost or pre-prepare ingredients in the morning',
            type: 'mental',
            description:
              'Evening meals requiring defrosted protein must be actioned 68 hours ahead  failure to do this collapses the evening plan at the worst time',
            burnoutRisk: 'critical',
          },
          {
            title: 'Execute the planned meal to schedule and brief',
            type: 'physical',
            description:
              "Cook a complete meal meeting dietary requirements, correct portions, ready on time for children's hunger and bedtime schedule",
            burnoutRisk: 'critical',
          },
          {
            title: 'Manage food resistance and picky eating without conflict',
            type: 'mental',
            description:
              'Present food positively; avoid short-order cooking but acknowledge legitimate preferences; maintain long-term dietary broadening strategy',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage mealtime behaviour and dynamics',
            type: 'mental',
            description:
              'Mealtimes are an emotional flashpoint  manage conflict, food refusal, sibling dynamics without creating negative food associations',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage post-meal cleanup within 30 minutes',
            type: 'physical',
            description:
              'Dishes, surfaces, floor under highchair, hob, splashbacks - delayed cleanup compounds and becomes overwhelming. Same-session cleaning prevents this.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Prepare school lunchboxes meeting all requirements',
            type: 'physical',
            description:
              'Daily assembly: nutritional content, school allergen policy compliance, child preference management, variety rotation, portion sizing',
            burnoutRisk: 'high',
          },
          {
            title: 'Serve meals at appropriate temperature and presentation',
            type: 'physical',
            description:
              "Hot food hot, cold food cold; appropriate cutlery, portion size, and presentation for each child's developmental stage",
            burnoutRisk: 'medium',
          },
          {
            title: 'Store leftovers correctly and label with date',
            type: 'physical',
            description:
              'Cool promptly, cover correctly, refrigerate within 2 hours, label with date  food safety is not optional; eaten within 23 days',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-8-1',
        name: 'Dishwasher & Kitchen Equipment Management',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Deep-clean oven quarterly',
            type: 'physical',
            description:
              'Interior racks, oven glass, hob burners  burnt residue builds into a fire risk and affects cooking performance',
            burnoutRisk: 'medium',
          },
          {
            title: 'Empty dishwasher promptly so it remains available',
            type: 'physical',
            description:
              'Full dishwasher left loaded prevents re-loading  a 5-minute task that blocks the entire kitchen cycle if deferred',
            burnoutRisk: 'medium',
          },
          {
            title: 'Hand-wash items not dishwasher safe',
            type: 'physical',
            description:
              "Wooden items, sharp knives, non-stick pans, children's plastic items  wash separately to prevent damage",
            burnoutRisk: 'low',
          },
          {
            title: 'Load dishwasher correctly and run the cycle',
            type: 'physical',
            description:
              'Correct loading, appropriate cycle selected, dishwasher salt and rinse aid maintained, filter cleaned monthly',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain dishwasher: salt, rinse aid, monthly filter clean',
            type: 'physical',
            description:
              'Check salt and rinse aid weekly; clean filter monthly; run an empty hot wash with dishwasher cleaner quarterly',
            burnoutRisk: 'low',
          },
        ],
      },
      {
        id: 'tpl-8-2',
        name: 'Food Safety & Hygiene Compliance',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Check use-by dates before cooking and discard expired items',
            type: 'physical',
            description:
              'Use-by dates are safety critical (unlike best-before). Cooking with expired raw meat or dairy risks food poisoning.',
            burnoutRisk: 'high',
          },
          {
            title: 'Follow correct defrosting protocols',
            type: 'physical',
            description:
              'Defrost in fridge overnight, not on counter. Microwave defrost only if cooking immediately. Improper defrosting is a food poisoning risk.',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain kitchen hand hygiene standards',
            type: 'physical',
            description:
              'Handwashing before food prep, between raw and cooked food handling, after touching bins or pets. Especially critical with young children helping.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Monitor fridge and freezer temperatures daily',
            type: 'physical',
            description:
              'Fridge 1-5°C, freezer -18°C. Temperature drift causes spoilage and food safety risk. Check thermometer daily.',
            burnoutRisk: 'high',
          },
          {
            title: 'Replace chopping boards, sponges, and cloths regularly',
            type: 'physical',
            description:
              'Sponges every 1-2 weeks, cloths daily in hot wash, chopping boards when scored or stained. These are bacterial reservoirs.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-8-3',
        name: 'Food Waste Management',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Compost or separate food waste per local council requirements',
            type: 'physical',
            description:
              'Maintain compost caddy, liner supply, and regular emptying cadence; understand what can and cannot go in the food waste bin',
            burnoutRisk: 'low',
          },
          {
            title: 'Freeze surplus food before it expires',
            type: 'physical',
            description:
              'Bread, milk, bananas, cooked meals - most foods freeze well if caught before expiry. Label with date and contents.',
            burnoutRisk: 'low',
          },
          {
            title: 'Monitor use-by dates and act within 24 hours of expiry',
            type: 'mental',
            description:
              "Daily fridge awareness: what must be used today, what can be stretched to tomorrow, what needs to be incorporated into that evening's meal",
            burnoutRisk: 'medium',
          },
          {
            title: 'Plan meals using ingredients approaching expiry first',
            type: 'mental',
            description:
              'Check fridge every 2-3 days and build next meal around what needs using. This is the single most effective waste reduction strategy.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Teach children about food waste and portion awareness',
            type: 'mental',
            description:
              'Serve smaller portions with option for seconds. Children who serve themselves waste less than those given adult-sized portions.',
            burnoutRisk: 'low',
          },
          {
            title: 'Track weekly food waste and feed back into meal planning',
            type: 'mental',
            description:
              "What was consistently not eaten? What rotted before use? This data directly improves next week's plan  waste is a planning diagnostic",
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-8-4',
        name: 'Kitchen Deep Clean & Organisation',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Clean and sanitise food waste bin thoroughly',
            type: 'physical',
            description:
              'Beyond emptying - remove, scrub, disinfect, and dry the bin. Particularly important in warm months when decomposition accelerates.',
            burnoutRisk: 'low',
          },
          {
            title: 'Clean behind and under major appliances',
            type: 'physical',
            description:
              'Pull out fridge, oven, and washing machine. Clean accumulated debris, check for leaks, pest evidence, or mould.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Deep clean oven including racks and glass',
            type: 'physical',
            description:
              'Remove racks, soak in degreaser, scrub oven interior. Burned-on residue is a fire risk and affects food taste.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Descale kettle, coffee machine, and taps',
            type: 'physical',
            description:
              'Hard water areas require monthly descaling - limescale reduces appliance efficiency and lifespan.',
            burnoutRisk: 'low',
          },
          {
            title: 'Reorganise cupboards and discard expired items',
            type: 'physical',
            description:
              'Check every tin, jar, and packet for expiry dates. Reorganise by category and frequency of use. Front-load items expiring soon.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-8-5',
        name: 'Weekly Grocery Shopping',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Choose shopping method: in-store vs. delivery vs. click-and-collect',
            type: 'mental',
            description:
              'Time vs. cost vs. quality tradeoff; delivery slots require 23 days advance booking for good availability',
            burnoutRisk: 'medium',
          },
          {
            title: 'Execute the shop: in-store or online',
            type: 'physical',
            description:
              'Navigate efficiently; handle product substitutions sensibly; resist impulse purchases outside the plan; check fresh produce quality',
            burnoutRisk: 'high',
          },
          {
            title: 'Finalise and organise shopping list by category',
            type: 'mental',
            description:
              'Merge meal plan requirements with ad-hoc household needs; sequence by store layout or delivery platform category for efficiency',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage fresh produce quality assessment',
            type: 'mental',
            description:
              'Check fruit, vegetables, meat, and fish for quality before purchasing  poor decisions at this stage cascade into meal failures',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage top-up shops mid-week as needed',
            type: 'physical',
            description:
              'Small shops for fresh produce, bread, milk, or forgotten items  these are real time-costs that should be noted and minimised by better planning',
            burnoutRisk: 'medium',
          },
          {
            title: 'Track weekly spend against grocery budget',
            type: 'mental',
            description:
              'Log grocery cost; flag category creep; identify where meal planning decisions are driving overspend',
            burnoutRisk: 'medium',
          },
          {
            title: 'Unpack, date, and store all items correctly',
            type: 'physical',
            description:
              'Fresh produce to fridge promptly; raw meat on bottom shelf; freezer items labelled with date; pantry organised front-to-back by expiry',
            burnoutRisk: 'high',
          },
        ],
      },
    ],
  },
  {
    id: 9,
    name: 'Cleaning - Daily & Weekly Hygiene',
    icon: '🧹',
    tasks: [
      {
        id: 'tpl-9-0',
        name: "Children's Bedroom & Play Area Management",
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Check under beds and in corners for hidden food or mess',
            type: 'physical',
            description:
              'Children hide food, tissues, and art projects in unexpected places - a weekly sweep prevents hygiene issues.',
            burnoutRisk: 'low',
          },
          {
            title: 'Clean and sanitise frequently touched toys',
            type: 'physical',
            description:
              'Plastic toys in warm soapy water, soft toys in washing machine. Particularly important during illness seasons.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain age-appropriate tidying expectations',
            type: 'mental',
            description:
              "Define what tidy means for each child's age - a 3-year-old cannot organise a bookshelf but can put toys in a box.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Rotate toy selection to maintain engagement',
            type: 'physical',
            description:
              'Store 50% of toys and rotate monthly - reduces mess, increases play value, and makes tidying manageable.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Supervise weekly toy declutter and organisation',
            type: 'physical',
            description:
              'Guide children through sorting toys into keep, donate, and bin categories - this is a teaching moment about ownership and organisation.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-9-1',
        name: 'Daily Surface & Tidying Maintenance',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Clear and wipe kitchen surfaces after every meal',
            type: 'physical',
            description:
              'After every meal: remove crumbs, wipe spills, clean food prep areas  5 minutes now prevents 30 minutes of baked-on build-up',
            burnoutRisk: 'high',
          },
          {
            title: 'Clear entrance, hallway, and high-traffic zones',
            type: 'physical',
            description:
              'Shoes, school bags, coats, mail, and delivered packages  front-of-house chaos compounds daily if not addressed',
            burnoutRisk: 'medium',
          },
          {
            title: 'Define the household daily tidying standard',
            type: 'mental',
            description:
              "Agree what 'tidy enough for tomorrow' means  ambiguity creates conflict when adults have different thresholds and one silently absorbs the gap",
            burnoutRisk: 'high',
          },
          {
            title: 'Empty kitchen bin before it overflows',
            type: 'physical',
            description:
              'Monitor kitchen bin capacity; empty before overflow  this is a simple task that consistently becomes an argument about who noticed it first',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain toilet hygiene throughout the day',
            type: 'physical',
            description:
              "Children's toilet hygiene requires adult oversight; spot-clean seat, rim, and floor around base as needed between weekly deep cleans",
            burnoutRisk: 'medium',
          },
          {
            title: "Return children's toys and items to their storage zones",
            type: 'physical',
            description:
              'End-of-day household reset: direct children to participate at age-appropriate level; model the behaviour you want to establish as habit',
            burnoutRisk: 'high',
          },
          {
            title: 'Sanitise high-touch surfaces in illness season',
            type: 'physical',
            description:
              'Door handles, light switches, remote controls, toilet flush, taps. During vomiting bugs or flu, sanitisation frequency prevents household-wide infection.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Spot-clean any spills or accidents immediately',
            type: 'physical',
            description:
              'Children create multiple spot-clean events per day; immediate response on upholstery and carpets prevents permanent staining',
            burnoutRisk: 'high',
          },
          {
            title: 'Wipe dining table and chair surfaces after meals',
            type: 'physical',
            description:
              'Food residue on chairs is a persistent sticky buildup; wipe seat padding and backs as well as the table surface',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-9-2',
        name: 'Hallway & Entrance Management',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Clean floors in high-traffic entrance areas',
            type: 'physical',
            description:
              'Mud, rain, leaves, grit - entrance floors need daily attention to prevent dirt being tracked through the house.',
            burnoutRisk: 'low',
          },
          {
            title: 'Clear shoes, coats, and bags from entrance daily',
            type: 'physical',
            description:
              "The hallway is the household's buffer zone. A cluttered entrance creates stress at every arrival and departure.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain coat hooks, shoe storage, and key hooks',
            type: 'physical',
            description:
              'Every item needs a home. Without designated storage, coats pile on banisters and keys become a daily search.',
            burnoutRisk: 'low',
          },
          {
            title: 'Manage seasonal entry challenges: mud, rain, snow, leaves',
            type: 'physical',
            description:
              'Boot tray in winter, doormat maintenance, umbrella stand - seasonal systems prevent seasonal cleaning crises.',
            burnoutRisk: 'low',
          },
          {
            title: 'Sort and process incoming items daily',
            type: 'mental',
            description:
              'Post, packages, school bags, shopping - everything that enters the house needs immediate routing to its correct location.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Wipe down door handles, light switches, and banister rails',
            type: 'physical',
            description:
              'High-touch surfaces in the entrance are the primary vector for bringing external germs into the household.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-9-3',
        name: 'Waste & Recycling Management',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Break down and dispose of cardboard and packaging',
            type: 'physical',
            description:
              'Online shopping packaging, cereal boxes, and delivery cardboard accumulates fast  break down, store appropriately, include in recycling',
            burnoutRisk: 'low',
          },
          {
            title: 'Empty internal kitchen and bathroom bins to external bins',
            type: 'physical',
            description:
              'Empty kitchen bin before collection day; bathroom bins weekly; nappy bins daily if applicable',
            burnoutRisk: 'medium',
          },
          {
            title: 'Set correct bins out the night before collection',
            type: 'physical',
            description:
              'Correct bins to the kerb the evening before collection; retrieve same day to prevent cluttering driveway and road',
            burnoutRisk: 'medium',
          },
          {
            title: 'Sort recycling correctly per local council rules',
            type: 'mental',
            description:
              'Contamination degrades recycling streams  know the specific rules for your council; label internal recycling bins if needed',
            burnoutRisk: 'low',
          },
          {
            title: 'Track bin collection schedule including bank holiday variations',
            type: 'mental',
            description:
              'Know which bin is collected which week; collection schedules change over bank holidays  missed collection compounds to an overflowing crisis quickly',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-9-4',
        name: 'Weekly Bathroom Deep Clean',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Basin, mirror, taps, and surrounding tiled surfaces',
            type: 'physical',
            description:
              'Toothpaste splatter on mirror, soap scum on taps, limescale on basin fixtures  requires descaling product in hard water areas',
            burnoutRisk: 'medium',
          },
          {
            title: 'Bath or shower: tiles, screen or curtain, tray, and fixtures',
            type: 'physical',
            description:
              'Soap scum on shower screen, mould-prevention spray on tile grout, clean showerhead limescale  full wet-area clean',
            burnoutRisk: 'medium',
          },
          {
            title: 'Empty and reline bathroom bins',
            type: 'physical',
            description:
              'Bathroom bins fill quickly and are commonly forgotten; check weekly minimum; more frequently during nappy stage or illness',
            burnoutRisk: 'low',
          },
          {
            title: 'Restock bathroom consumables',
            type: 'mental',
            description:
              'Check and replace: toilet paper, hand soap, shampoo, conditioner, toothpaste, bath products, clean towels  ongoing background inventory tracking',
            burnoutRisk: 'medium',
          },
          {
            title: 'Schedule bathroom clean and stock cleaning products in advance',
            type: 'mental',
            description:
              'Assign a day and time; ensure all cleaning products are stocked before the clean begins  mid-clean supply discovery is a common interruption',
            burnoutRisk: 'medium',
          },
          {
            title: 'Toilet: bowl, under rim, seat, lid, base, and floor surround',
            type: 'physical',
            description:
              'Full toilet clean with correct disinfectant; under-rim is the most critical hygiene zone and the most commonly missed',
            burnoutRisk: 'high',
          },
          {
            title: 'Wash bath mat and hand towels',
            type: 'physical',
            description:
              'Bath mats require weekly washing; hand towels should be rotated 2x per week in households with young children',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-9-5',
        name: 'Weekly Floor Cleaning (Vacuum & Mop)',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Allow full drying before foot traffic',
            type: 'mental',
            description:
              'Wet floors + children + socks = slip risk and mop-footprint frustration  time mopping to allow proper drying',
            burnoutRisk: 'low',
          },
          {
            title: 'Clear all floor zones before cleaning',
            type: 'physical',
            description:
              'Toys, shoes, furniture items temporarily relocated  vacuuming or mopping around obstacles is ineffective',
            burnoutRisk: 'medium',
          },
          {
            title: 'Hard floors: sweep then mop with correct product for floor type',
            type: 'physical',
            description:
              'Sweep loose debris first; mop with product appropriate for the floor material (wood, tile, vinyl  all different requirements)',
            burnoutRisk: 'medium',
          },
          {
            title: 'Under furniture, dining table, and kitchen floor beneath appliances',
            type: 'physical',
            description:
              'Under the dining table and beneath the fridge and dishwasher accumulate food debris rapidly  include in weekly cycle',
            burnoutRisk: 'medium',
          },
          {
            title: 'Vacuum all carpeted areas systematically room by room',
            type: 'physical',
            description:
              'Work methodically; edges and corners need specific attention; stairs require dedicated time and technique',
            burnoutRisk: 'medium',
          },
        ],
      },
    ],
  },
  {
    id: 10,
    name: 'Cleaning - Deep & Preventive',
    icon: '🧼',
    tasks: [
      {
        id: 'tpl-10-0',
        name: 'Annual Appliance Deep Clean',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Clean dishwasher filter, spray arms, and door edges',
            type: 'physical',
            description:
              'Monthly filter clean, quarterly spray arm descale. Door edges and seal accumulate food debris that causes odour.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Clean extractor hood and replace or clean filters',
            type: 'physical',
            description:
              'Grease-laden filters are a fire risk and reduce extraction efficiency. Clean monthly if cooking frequently.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Clean refrigerator coils and check door seals',
            type: 'physical',
            description:
              'Dusty coils increase energy consumption. Worn door seals cause temperature loss. Both reduce appliance lifespan.',
            burnoutRisk: 'low',
          },
          {
            title: 'Deep clean washing machine drum, detergent drawer, and seal',
            type: 'physical',
            description:
              'Run empty hot cycle with machine cleaner monthly. Clean door seal where mould, hair, and debris accumulate.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Defrost freezer and clean interior',
            type: 'physical',
            description:
              'Ice buildup reduces efficiency. Annual defrost, inventory check, and interior clean. Coordinate with low stock levels.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-10-1',
        name: 'Filter & Consumable Replacement Programme',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Execute replacement, run test cycle, and record date in log',
            type: 'physical',
            description:
              'Replace filter, run cycle to verify function, update maintenance log with date  prevents the interval drifting through vague memory',
            burnoutRisk: 'low',
          },
          {
            title: 'Maintain a master list of all filters and consumables needing replacement',
            type: 'mental',
            description:
              'HVAC filter, range hood grease filter, cooker hood charcoal filter, water filter, vacuum bag/filter, dishwasher filter, washing machine drum  each has a different interval',
            burnoutRisk: 'medium',
          },
          {
            title: 'Purchase correct replacement parts before existing filter fails',
            type: 'physical',
            description:
              'Buy replacements before the current filter is blocked  filter performance degrades gradually but the impact compounds over time',
            burnoutRisk: 'low',
          },
          {
            title: 'Record model numbers and correct replacement specifications',
            type: 'mental',
            description:
              'Correct filter sizes and specifications vary by appliance model  record in household maintenance log to avoid incorrect purchases',
            burnoutRisk: 'medium',
          },
          {
            title: 'Set calendar reminders per appliance at correct intervals',
            type: 'mental',
            description:
              'HVAC: 3 months. Range hood: 36 months. Water filter: 6 months. Washing machine: monthly drum clean. Smoke detectors: annual battery',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-10-2',
        name: 'Mould Inspection & Prevention',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: "Address black mould in children's bedrooms as urgent health priority",
            type: 'physical',
            description:
              'Mould spores cause respiratory illness, especially in children. Bedroom mould is not cosmetic - it is a health emergency requiring immediate root-cause resolution.',
            burnoutRisk: 'critical',
          },
          {
            title:
              'Apply correct treatment: anti-mould spray, ventilation improvement, or structural remedy',
            type: 'physical',
            description:
              'Surface: anti-mould product and ventilation; persistent/structural: landlord notification or damp surveyor  treating symptom without cause will fail',
            burnoutRisk: 'high',
          },
          {
            title: 'Change ventilation habits to prevent recurrence',
            type: 'mental',
            description:
              'Open bathroom window post-shower; run extractor fan during and 15 minutes post-shower; move large furniture from external walls',
            burnoutRisk: 'medium',
          },
          {
            title: "Check for mould in children's bedrooms specifically",
            type: 'physical',
            description:
              'Children spend 10+ hours in their bedroom; mould in sleeping rooms is a significant respiratory health concern  higher priority zone',
            burnoutRisk: 'high',
          },
          {
            title: 'Conduct monthly 5-minute visual check of all risk zones',
            type: 'physical',
            description:
              'Look for: black spotting, grey-green patches, musty smell, peeling paint, discolouration near vents or windows',
            burnoutRisk: 'high',
          },
          {
            title: 'Identify and map all high-risk mould zones in the home',
            type: 'mental',
            description:
              'Bathrooms, window sills, behind large furniture on external walls, loft hatch surround, under kitchen sink, utility room  know your home',
            burnoutRisk: 'high',
          },
          {
            title: 'Identify root cause of any mould found',
            type: 'mental',
            description:
              'Surface mould (cleaning issue) vs. structural damp (building issue) vs. condensation (ventilation issue)  different causes require different solutions',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-10-3',
        name: 'Pest Prevention & Response',
        frequency: 'Seasonal',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Annual sealing of entry points',
            type: 'physical',
            description:
              'Steel wool and expanding foam around pipe entries, gaps under doors, loft hatch seals, cavity wall vents  physical barrier is the most effective prevention',
            burnoutRisk: 'medium',
          },
          {
            title: 'Engage qualified pest control professional when needed',
            type: 'physical',
            description:
              'Book a qualified contractor; prepare the home per their instructions; follow the post-treatment protocol and re-inspection schedule',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain food storage in sealed containers in kitchen and pantry',
            type: 'physical',
            description:
              'Airtight containers for all dry goods; no open packets; lift and clean under all appliances  passive prevention through environment design',
            burnoutRisk: 'medium',
          },
          {
            title: 'Remove standing water and decaying organic matter from garden',
            type: 'physical',
            description:
              'Standing water in plant pots, gutters, or drains breeds mosquitoes; decaying wood or compost near the building attracts rodents',
            burnoutRisk: 'low',
          },
          {
            title: 'Respond promptly to first signs of infestation: within 48 hours',
            type: 'physical',
            description:
              'First mouse dropping, ant trail, or wasp nest  act within 48 hours; delay gives the population time to establish and multiply',
            burnoutRisk: 'high',
          },
          {
            title: 'Seasonal vulnerability assessment by pest type and season',
            type: 'mental',
            description:
              'Autumn: mice and rats. Spring: ants and earwigs. Summer: wasps and flies. Winter: silverfish and moths. Proactive blocking is far cheaper than reactive treatment',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-10-4',
        name: 'Quarterly Deep Clean',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Clean inside kitchen appliances: fridge, oven, microwave',
            type: 'physical',
            description:
              'Full interior clean of each appliance; remove fridge shelves and drawers; degrease oven interior; descale microwave',
            burnoutRisk: 'medium',
          },
          {
            title: 'Clean windows and window frames inside',
            type: 'physical',
            description:
              'Glass cleaned with streak-free solution; window frames including tracks and seals  condensation build-up in tracks promotes mould',
            burnoutRisk: 'medium',
          },
          {
            title: 'Create a room-by-room task scope list',
            type: 'mental',
            description:
              'Identify every task not covered in weekly cleaning: behind appliances, inside cupboards, under beds, skirting boards, light fixtures, tops of wardrobes',
            burnoutRisk: 'medium',
          },
          {
            title: 'Execute deep clean zone by zone: top-down, inside-out',
            type: 'physical',
            description:
              'Work systematically from ceiling to floor in each zone; clean inside storage before cleaning surfaces; move furniture to clean behind',
            burnoutRisk: 'medium',
          },
          {
            title: 'Log any maintenance issues discovered during the clean',
            type: 'mental',
            description:
              'Mould behind furniture, cracks in grout, worn seals, evidence of pest activity  add immediately to maintenance action queue',
            burnoutRisk: 'medium',
          },
          {
            title: 'Schedule deep clean dates before each quarter begins',
            type: 'mental',
            description:
              "Block a half-day per quarter in the household calendar during the planning phase  not 'when we get around to it'",
            burnoutRisk: 'medium',
          },
          {
            title: 'Verify specialist cleaning supply stock before the clean day',
            type: 'physical',
            description:
              'Oven cleaner, limescale remover, mould spray, grout cleaner, upholstery cleaner, microfibre cloths  confirm stock before the morning of the clean',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-10-5',
        name: 'Upholstery & Carpet Deep Maintenance',
        frequency: 'Bi-annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Deep clean all upholstered furniture',
            type: 'physical',
            description:
              'Vacuum all cushions and crevices. Spot-treat stains. Consider professional steam cleaning annually for high-use sofas.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Flip and rotate mattresses',
            type: 'physical',
            description:
              'Rotate every 3 months, flip if double-sided. Uneven wear creates sleep quality issues and shortens mattress lifespan.',
            burnoutRisk: 'low',
          },
          {
            title: 'Inspect carpet edges and underlay for moth or beetle damage',
            type: 'mental',
            description:
              'Carpet beetles and clothes moths cause progressive damage invisible until severe. Check dark undisturbed areas.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Professional carpet cleaning for high-traffic areas',
            type: 'physical',
            description:
              'Book professional cleaning for hallways, living room, and stairs. Children and pets accelerate carpet degradation.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Treat and protect high-wear fabric areas',
            type: 'physical',
            description:
              'Apply fabric protector to sofa arms, dining chairs, and car seats after cleaning. Prevention is cheaper than replacement.',
            burnoutRisk: 'low',
          },
          {
            title: 'Treat pet odour in fabrics with enzyme-based cleaners',
            type: 'physical',
            description:
              'Pet households need specialist cleaning. Standard products mask rather than eliminate pet odour from upholstery.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-10-6',
        name: 'Window & External Glass Cleaning',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Address condensation-related window damage promptly',
            type: 'mental',
            description:
              'Persistent condensation causes wood rot in frames and mould on seals. Identify cause: inadequate ventilation, failed double glazing, or humidity.',
            burnoutRisk: 'high',
          },
          {
            title: 'Clean all interior window surfaces including frames and tracks',
            type: 'physical',
            description:
              'Window tracks accumulate dirt, dead insects, and mould - clean with a brush and vacuum before wiping surfaces.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Clean blinds, shutters, and curtain rails during window clean',
            type: 'physical',
            description:
              "While windows are exposed, clean the surrounding hardware. Dusty blinds redistribute dust every time they're adjusted.",
            burnoutRisk: 'low',
          },
          {
            title: 'Clean exterior windows or book professional window cleaner',
            type: 'physical',
            description:
              'Upper floor windows require professional access equipment - book quarterly and confirm insurance and access arrangements.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Clean mirrors, glass doors, and glass shower screens',
            type: 'physical',
            description:
              'Limescale on shower glass requires specific product - weekly maintenance wipe prevents quarterly heavy descaling.',
            burnoutRisk: 'low',
          },
          {
            title: 'Inspect window seals for deterioration',
            type: 'mental',
            description:
              'Failed seals cause condensation between panes and heat loss. Early identification prevents costly full-window replacement.',
            burnoutRisk: 'medium',
          },
        ],
      },
    ],
  },
  {
    id: 11,
    name: 'Laundry & Textiles',
    icon: '👔',
    tasks: [
      {
        id: 'tpl-11-0',
        name: 'Bedding Rotation & Linen Management',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Maintain linen cupboard organisation',
            type: 'physical',
            description:
              'Matched sets together; towels folded consistently; labels if needed  accessible in the dark on demand is the test',
            burnoutRisk: 'low',
          },
          {
            title: 'Manage mattress protector hygiene',
            type: 'physical',
            description:
              'Mattress protectors washed monthly; having a spare per bed enables same-day replacement after an accident without waiting for laundry',
            burnoutRisk: 'high',
          },
          {
            title: 'Pillow hygiene: wash covers weekly, pillows themselves monthly',
            type: 'physical',
            description:
              'Pillows accumulate dust mites rapidly  covers weekly in the main wash; the pillows themselves on a hot monthly cycle',
            burnoutRisk: 'medium',
          },
          {
            title: 'Seasonal duvet weight changeover',
            type: 'physical',
            description:
              'Switch from heavy winter to lighter summer duvet at season transition; retrieve correct tog from storage; check for odour or damage',
            burnoutRisk: 'medium',
          },
          {
            title: 'Strip, wash, and remake beds on the same day',
            type: 'physical',
            description:
              "Starting the wash in the morning ensures bedding is dry and available for bedtime  timing discipline prevents the 'sleeping in a duvet cover' emergency",
            burnoutRisk: 'high',
          },
          {
            title: 'Track bedding change frequency per bed',
            type: 'mental',
            description:
              "Children's bedding requires more frequent changing due to illness, sweating, and accidents  maintain per-bed awareness across the household",
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-11-1',
        name: 'Clothing Repairs & Specialist Care',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Assess repair vs. replace decisions for damaged items',
            type: 'mental',
            description:
              'Is the garment worth repairing? Cost of repair vs. replacement. Sentimental value vs. practical value. Make the decision promptly rather than storing damaged items indefinitely.',
            burnoutRisk: 'low',
          },
          {
            title: 'Manage dry cleaning drop-off and collection',
            type: 'physical',
            description:
              'Identify items requiring professional cleaning, find reliable dry cleaner, manage drop-off/pickup cycle, check items on return.',
            burnoutRisk: 'low',
          },
          {
            title: 'Manage shoe repairs: re-heeling, re-soling, zip repair',
            type: 'physical',
            description:
              'Quality shoe repair extends life of good shoes by years. Find a cobbler. Allow 1 week turnaround.',
            burnoutRisk: 'low',
          },
          {
            title: 'Sew buttons, repair hems, and fix minor garment damage',
            type: 'physical',
            description:
              'Basic sewing kit and ability to make small repairs extends garment life significantly. A missing button makes a shirt unwearable.',
            burnoutRisk: 'low',
          },
          {
            title: 'Take garments to tailor or alteration service',
            type: 'physical',
            description:
              'Hems, waist adjustments, zip replacements. Find a reliable alterations service. Budget 1-2 weeks turnaround.',
            burnoutRisk: 'low',
          },
        ],
      },
      {
        id: 'tpl-11-2',
        name: 'Ironing & Garment Care',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Identify and stage items requiring ironing',
            type: 'mental',
            description:
              "Work shirts, school shirts, special occasion items  batch and stage to avoid ironing everything urgently the morning it's needed",
            burnoutRisk: 'medium',
          },
          {
            title: 'Iron and hang or fold immediately',
            type: 'physical',
            description:
              'Ironed items left in a pile lose effect within hours  immediate hanging or flat folding is required for the task to have had any value',
            burnoutRisk: 'low',
          },
          {
            title: 'Maintain iron and ironing board in working condition',
            type: 'physical',
            description:
              'Descale iron regularly, clean soleplate, check ironing board cover. A faulty iron damages clothes.',
            burnoutRisk: 'low',
          },
          {
            title: 'Prioritise ironing by urgency: school uniform and work clothes first',
            type: 'physical',
            description:
              "Not everything needs ironing. Prioritise visible items and accept that children's casual clothes rarely require pressing.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Set correct iron temperature per fabric type',
            type: 'physical',
            description:
              'Natural fibres (linen, cotton) need high heat; synthetics and blends need low heat  errors cause irreversible damage',
            burnoutRisk: 'medium',
          },
          {
            title: 'Use steamer or tumble dryer de-wrinkle as time-saving alternatives',
            type: 'physical',
            description:
              'Hanging clothes in a steamy bathroom, using a garment steamer, or tumble dryer refresh cycle can replace ironing for many items.',
            burnoutRisk: 'low',
          },
        ],
      },
      {
        id: 'tpl-11-3',
        name: 'Seasonal Textile Storage',
        frequency: 'Bi-annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Identify all textiles for storage vs. active use rotation',
            type: 'mental',
            description:
              'Seasonal clothing, spare duvets, table linens for occasions, holiday towels, curtains  categorise before washing and packing',
            burnoutRisk: 'medium',
          },
          {
            title: 'Label all storage bags clearly with contents, season, and size',
            type: 'physical',
            description:
              "'Summer clothes  ages 34' is retrievable in 6 months; 'bag' is not  labelling at packing time costs 30 seconds",
            burnoutRisk: 'low',
          },
          {
            title: 'Pack with appropriate moth deterrents',
            type: 'physical',
            description:
              'Cedar balls, lavender sachets, or mothballs; vacuum-pack bags for bulky items; seal completely',
            burnoutRisk: 'medium',
          },
          {
            title: 'Store in accessible, low-humidity location',
            type: 'physical',
            description:
              'Avoid under-stairs damp areas; loft storage requires insulation and rodent checks; add a silica gel packet to sealed bags',
            burnoutRisk: 'low',
          },
          {
            title: 'Wash and fully dry everything before storage',
            type: 'physical',
            description:
              'Storing dirty textiles invites moth damage, permanent staining, mould, and odour  wash or dry-clean every item before packing',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-11-4',
        name: 'Shoe & Footwear Management',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: "Check children's shoe fit monthly",
            type: 'physical',
            description:
              "Children's feet grow in spurts - ill-fitting shoes cause pain and long-term foot problems. Press thumb test on all shoes monthly.",
            burnoutRisk: 'high',
          },
          {
            title: 'Clean and waterproof school shoes weekly in winter',
            type: 'physical',
            description:
              'Muddy, wet school shoes need cleaning, drying, and re-waterproofing - neglect shortens shoe life and causes wet feet.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Ensure appropriate footwear exists for every activity',
            type: 'mental',
            description:
              'School shoes, PE trainers, wellies, sandals, slippers, formal shoes for events - anticipate needs before the event morning.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage shoe odour with regular cleaning and deodorising',
            type: 'physical',
            description:
              "Children's shoes develop odour quickly. Remove insoles to dry, use bicarbonate of soda overnight, wash machine-washable shoes monthly.",
            burnoutRisk: 'low',
          },
          {
            title: 'Organise shoe storage and discard outgrown pairs',
            type: 'physical',
            description:
              'Keep only shoes that fit and are worn - outgrown shoes cluttering the hallway create morning search chaos.',
            burnoutRisk: 'low',
          },
          {
            title: 'Track school shoe replacement cycle and budget accordingly',
            type: 'mental',
            description:
              'Primary school children typically need new school shoes every 4-6 months. Budget for 2-3 pairs per year per child.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-11-5',
        name: 'Stain Treatment & Garment Rescue',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Assess whether garments can be saved or should be replaced',
            type: 'mental',
            description:
              'Some stains and damage are permanent. Making the call to retire a garment prevents repeated wash-and-hope cycles.',
            burnoutRisk: 'low',
          },
          {
            title: 'Keep a stain treatment quick-reference guide accessible',
            type: 'physical',
            description:
              "Laminated card near the washing machine with common stain treatments. Under stress, you won't remember the correct method.",
            burnoutRisk: 'low',
          },
          {
            title: 'Know which stains require cold water vs hot water treatment',
            type: 'mental',
            description:
              'Blood, dairy, egg = cold water. Grease, oil = hot water and detergent. Wrong temperature sets the stain permanently.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain stain treatment supplies',
            type: 'physical',
            description:
              'Stock stain remover spray, white vinegar, bicarbonate of soda, oxygen bleach - having the right product available is half the battle.',
            burnoutRisk: 'low',
          },
          {
            title: 'Manage school uniform emergency replacements',
            type: 'physical',
            description:
              'Red sauce on the only clean white shirt at 7:30am. Keep one emergency spare of each key uniform item for exactly this moment.',
            burnoutRisk: 'high',
          },
          {
            title: 'Treat stains immediately before they set',
            type: 'physical',
            description:
              'Different stains require different treatments: cold water for blood, hot for grease, enzyme spray for protein. Speed is critical.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-11-6',
        name: 'Towel & Bathroom Textile Rotation',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Assign coloured towels per family member to track usage',
            type: 'physical',
            description:
              'Each person gets a designated colour. Makes rotation tracking simple and prevents shared-towel hygiene issues.',
            burnoutRisk: 'low',
          },
          {
            title: 'Maintain adequate towel inventory for rotation',
            type: 'physical',
            description:
              'Minimum 3 sets per bathroom plus beach/swimming towels. Insufficient stock forces reuse of damp towels.',
            burnoutRisk: 'low',
          },
          {
            title: 'Replace bath towels every 3-4 uses maximum',
            type: 'physical',
            description:
              'Damp towels in bathrooms breed bacteria rapidly. Establish a rotation: fresh towels Monday and Thursday minimum.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Replace hand towels in kitchen and bathroom every 2 days',
            type: 'physical',
            description:
              'Hand towels in households with children become contaminated rapidly. More frequent rotation reduces illness transmission.',
            burnoutRisk: 'low',
          },
          {
            title: 'Replace worn towels annually before they lose absorbency',
            type: 'physical',
            description:
              'Old towels that no longer dry effectively waste time through repeat drying. Demote to cleaning rags and replace.',
            burnoutRisk: 'low',
          },
          {
            title: 'Wash bath mats weekly on hot cycle',
            type: 'physical',
            description:
              'Bath mats are one of the most bacteria-laden items in the home. Weekly hot wash is non-negotiable.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-11-7',
        name: 'Weekly Laundry Cycle',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Descale washing machine monthly with drum clean cycle',
            type: 'physical',
            description:
              'Run an empty hot drum-clean cycle monthly; check and clean the door seal regularly; clean the filter every 36 months',
            burnoutRisk: 'low',
          },
          {
            title: 'Dry appropriately: tumble vs. air dry vs. flat dry by garment',
            type: 'physical',
            description:
              "Woollens flat-dry to prevent stretching; delicates air-dry away from direct heat; children's items checked for shrinkage if tumble-drying",
            burnoutRisk: 'high',
          },
          {
            title: 'Fold immediately after drying to prevent creasing',
            type: 'physical',
            description:
              'Fold while warm from dryer or remove from airer promptly  delayed folding multiplies ironing requirement',
            burnoutRisk: 'high',
          },
          {
            title: 'Involve children in age-appropriate laundry tasks',
            type: 'mental',
            description:
              '3-year-olds can put socks in a drawer; 5-year-olds can put away their own folded items  building this habit now creates lasting long-term load reduction',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage school uniform turnaround for next-day wear',
            type: 'physical',
            description:
              'Some families have limited uniform sets. Evening wash, overnight dry, and morning iron cycle requires tight scheduling.',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor and maintain detergent, fabric softener, and wash ball supplies',
            type: 'mental',
            description: 'Running out mid-week disrupts the cycle; keep a 2-week supply buffer',
            burnoutRisk: 'low',
          },
          {
            title: 'Monitor laundry accumulation and prioritise by urgency',
            type: 'mental',
            description:
              "Track school uniform urgency, sports kit turnaround, towel and bedding cycles  pre-empt the 'I have nothing to wear tomorrow' crisis with 24-hour anticipation",
            burnoutRisk: 'high',
          },
          {
            title: 'Pre-treat stains before loading',
            type: 'physical',
            description:
              'Grass, food, blood, and ink stains require pre-treatment  loading without treatment makes many stains permanent',
            burnoutRisk: 'medium',
          },
          {
            title: 'Put away in correct locations  complete the cycle',
            type: 'physical',
            description:
              'This is the most commonly abandoned step; a basket of clean folded laundry sitting for 3+ days is normalised in most households but is a failure point',
            burnoutRisk: 'high',
          },
          {
            title: 'Select correct wash programme and temperature',
            type: 'physical',
            description:
              'Programme and temperature varies by fabric; care label checking is not optional for anything that can shrink, fade, or felt',
            burnoutRisk: 'medium',
          },
          {
            title: 'Sort by colour, fabric type, and temperature requirement',
            type: 'physical',
            description:
              'Darks, colours, whites separated; delicates and woollens identified; items requiring hand wash or dry clean removed before loading',
            burnoutRisk: 'high',
          },
          {
            title: 'Sort into individual family member piles',
            type: 'physical',
            description:
              "Sort to each person's pile before put-away  reduces effort and prevents items ending up in the wrong room",
            burnoutRisk: 'medium',
          },
          {
            title: 'Teach age-appropriate children to participate in laundry tasks',
            type: 'mental',
            description:
              'Sorting colours (age 5+), folding simple items (age 6+), putting away own clothes (age 4+). Investment now creates long-term load reduction.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Transfer promptly from drum after cycle completes',
            type: 'mental',
            description:
              'Clothes left wet in drum for more than 34 hours acquire mildew odour and typically require re-washing  cycle completion monitoring is active mental work',
            burnoutRisk: 'high',
          },
          {
            title: 'Wash contaminated items from illness immediately on hot cycle',
            type: 'physical',
            description:
              'Vomit, diarrhoea, blood-contaminated bedding and clothing must be washed at 60°C minimum immediately. Delay spreads infection through the household.',
            burnoutRisk: 'critical',
          },
        ],
      },
    ],
  },
  {
    id: 12,
    name: 'Home Maintenance & Safety',
    icon: '🔧',
    tasks: [
      {
        id: 'tpl-12-0',
        name: 'Annual Boiler & Heating System Service',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Bleed radiators before first heating use of the season',
            type: 'physical',
            description:
              'Cold patches at the top of radiators indicate trapped air  bleed key on every radiator showing cold spots before the heating season',
            burnoutRisk: 'medium',
          },
          {
            title: 'Book service engineer in late summer before heating season',
            type: 'mental',
            description:
              'Gas engineers are fully booked OctoberNovember; book in AugustSeptember to avoid long wait and cold-home crisis in first cold snap',
            burnoutRisk: 'high',
          },
          {
            title: 'Check boiler pressure and top up if below operating range',
            type: 'physical',
            description:
              'Boiler pressure should typically sit between 11.5 bar when cold; know how to repressurise safely using the filling loop',
            burnoutRisk: 'medium',
          },
          {
            title: 'Document findings and file the Gas Safety Certificate',
            type: 'mental',
            description:
              'Store the certificate; note any advisory items; add any recommended repairs to the maintenance queue with a target completion date',
            burnoutRisk: 'high',
          },
          {
            title: 'Ensure adult access availability for the service visit',
            type: 'mental',
            description:
              'Arrange to work from home or take leave for the service day; identify and resolve access issues before the engineer arrives',
            burnoutRisk: 'medium',
          },
          {
            title: 'Programme thermostat for winter schedule',
            type: 'physical',
            description:
              "Adjust timer and set temperatures for the household's winter routine; optimise for energy efficiency and children's schedule",
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-12-1',
        name: 'Childproofing & Home Safety Audit',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Audit cleaning product and medication storage security',
            type: 'mental',
            description:
              'All chemicals, medicines, and small batteries must be inaccessible to children. High locked storage, not under the sink.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Check stair gates, window locks, and cupboard locks',
            type: 'physical',
            description:
              'Test every safety device quarterly. Loose stair gates are more dangerous than no gate at all.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Reassess childproofing as children develop new abilities',
            type: 'mental',
            description:
              "A child who couldn't open a gate last month can this month. Safety measures must evolve with the child's developmental stage.",
            burnoutRisk: 'critical',
          },
          {
            title: 'Review garden and outdoor area safety',
            type: 'physical',
            description:
              'Pond covers, trampoline nets, garden tool storage, toxic plants, fence gaps. Outdoor risks change seasonally.',
            burnoutRisk: 'high',
          },
          {
            title: 'Secure furniture, TVs, and heavy items to walls',
            type: 'physical',
            description:
              'Tip-over deaths from unsecured furniture are preventable. Anchor all tall furniture, TVs, and heavy items.',
            burnoutRisk: 'critical',
          },
        ],
      },
      {
        id: 'tpl-12-2',
        name: 'Electrical Safety & Appliance Management',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Clean dryer lint filter and vent annually',
            type: 'physical',
            description:
              'Lint buildup is a significant fire risk. Clean the filter after every use and deep-clean the vent system annually.',
            burnoutRisk: 'high',
          },
          {
            title: 'Inspect all visible electrical cables and sockets',
            type: 'physical',
            description:
              'Check for fraying, scorch marks, loose sockets, and overloaded extension leads. Electrical faults are a leading cause of house fires.',
            burnoutRisk: 'high',
          },
          {
            title: 'PAT test or visually inspect portable appliances',
            type: 'physical',
            description:
              'Kettles, toasters, heaters, chargers - check plugs, cables, and casings for damage. Replace rather than repair.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Register all new appliances for warranty and recall alerts',
            type: 'physical',
            description:
              'Product registration ensures you receive safety recall notifications. Unregistered appliances may have known defects you never hear about.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Test all RCD/trip switches on the consumer unit',
            type: 'physical',
            description:
              'Press test button on each RCD quarterly. If it does not trip, the safety device has failed and needs immediate electrician attention.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-12-3',
        name: 'Garden & Outdoor Maintenance',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Apply seasonal lawn and garden treatments',
            type: 'physical',
            description:
              'Scarification, aeration, overseeding, fertilising, weed killer  correct products in correct months; incorrect timing wastes product and can damage lawn',
            burnoutRisk: 'low',
          },
          {
            title: 'Boundary, fence, and gate inspection and maintenance',
            type: 'physical',
            description:
              "Annual inspection: look for rot, loose posts, broken latches  repair before winter exacerbates damage; security check for children's safety",
            burnoutRisk: 'medium',
          },
          {
            title: 'Define a seasonal garden task calendar at the start of each season',
            type: 'mental',
            description:
              'Map key tasks by month: soil preparation, bulb planting, pruning cycles, lawn treatment, frost preparation  this requires horticultural awareness and planning',
            burnoutRisk: 'medium',
          },
          {
            title: 'Gutter clearance in autumn after leaf fall',
            type: 'physical',
            description:
              'Clear leaf debris from all gutters and downpipes before winter rains  blocked gutters cause significant water ingress and structural damage',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain child-safe garden: check play equipment annually',
            type: 'physical',
            description:
              'Annual inspection of swing sets, climbing frames, trampolines  check for rust, sharp edges, loose bolts, UV-degraded plastic',
            burnoutRisk: 'high',
          },
          {
            title: 'Ongoing weed management',
            type: 'physical',
            description:
              'Weekly 15-minute weed session prevents summer overwhelm; identify invasive species requiring root removal vs. surface pulling',
            burnoutRisk: 'medium',
          },
          {
            title: 'Outdoor furniture: seasonal clean, cover, and winter storage',
            type: 'physical',
            description:
              'Clean and dry furniture before storing or covering; protect from UV, frost, and moisture damage',
            burnoutRisk: 'low',
          },
          {
            title: 'Weekly lawn mowing during growing season',
            type: 'physical',
            description:
              'Mow at correct height; edge borders; manage clippings disposal or composting  April through October minimum',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-12-4',
        name: 'Leak Detection & Plumbing Prevention',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Clear blocked drains before they back up',
            type: 'physical',
            description:
              'Kitchen drain: monthly baking soda and vinegar or enzymatic cleaner; bathroom drain: hair trap cleaned weekly; outdoor drains checked seasonally',
            burnoutRisk: 'medium',
          },
          {
            title: 'Drain and insulate outdoor taps and exposed pipework before winter',
            type: 'physical',
            description:
              'Turn off outdoor water supply at isolation valve; drain hosepipes; lag any exposed external pipework before first frost',
            burnoutRisk: 'medium',
          },
          {
            title: 'Locate and ensure all adults can operate the water stopcock',
            type: 'mental',
            description:
              'Every adult in the household must be able to find and operate the stopcock independently within 2 minutes  this is non-negotiable',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor water bill for unexplained increases',
            type: 'mental',
            description:
              'A sudden increase in water usage without lifestyle change indicates a hidden leak  check meter, then investigate',
            burnoutRisk: 'medium',
          },
          {
            title: 'Monthly visual inspection of all plumbing risk zones',
            type: 'physical',
            description:
              'Under kitchen sink, bathroom sink, toilet cistern, behind washing machine, under dishwasher  look for staining, swelling, soft floor, musty smell',
            burnoutRisk: 'high',
          },
          {
            title: 'Respond immediately to any active leak: stopcock off first',
            type: 'physical',
            description:
              'Turn off stopcock; contain water with towels; photograph damage for insurance; call an emergency plumber within hours',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-12-5',
        name: 'Painting & Decorating Maintenance',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Address condensation and ventilation issues proactively',
            type: 'mental',
            description:
              'Opening windows, using extractor fans, monitoring humidity. Persistent condensation indicates a ventilation problem needing professional assessment.',
            burnoutRisk: 'high',
          },
          {
            title: 'Address damp patches before decorating over them',
            type: 'mental',
            description:
              'Painting over damp is cosmetic. The underlying cause must be fixed first or damage will return and worsen.',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain paint colour records and leftover paint storage',
            type: 'physical',
            description:
              'Record exact paint codes, brands, and finishes for every room. Store leftover paint correctly: sealed, labelled, frost-free location.',
            burnoutRisk: 'low',
          },
          {
            title: 'Maintain sealant around baths, showers, and sinks',
            type: 'physical',
            description:
              'Inspect silicone sealant quarterly. Cracked or mouldy sealant allows water behind tiles causing structural damage.',
            burnoutRisk: 'high',
          },
          {
            title: 'Plan and budget for decoration refresh cycle',
            type: 'mental',
            description:
              "Children's rooms every 3-4 years, high-traffic areas every 5 years. Budget in advance rather than reacting to embarrassment when visitors come.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Touch up scuffed walls and damaged paintwork',
            type: 'physical',
            description:
              'Children create wall damage continuously. Touch-up paint stored from original decoration saves full repainting.',
            burnoutRisk: 'low',
          },
        ],
      },
      {
        id: 'tpl-12-6',
        name: 'Seasonal Exterior Maintenance',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Check and maintain exterior paintwork and woodwork',
            type: 'physical',
            description:
              'Peeling paint on window frames, doors, and fascia boards allows water ingress and rot. Sand and repaint before damage progresses.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Clear gutters and downpipes before winter',
            type: 'physical',
            description:
              'Blocked gutters cause water overflow damaging walls and foundations. Clean in late autumn after leaf fall.',
            burnoutRisk: 'high',
          },
          {
            title: 'Inspect and maintain fencing, gates, and boundaries',
            type: 'physical',
            description:
              'Loose fence panels, broken gate latches, overgrown boundaries - particularly important for child and pet safety and neighbour relations.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Inspect roof tiles and flashing from ground level',
            type: 'mental',
            description:
              'Look for slipped, cracked, or missing tiles. Check lead flashing around chimneys and vents. Report issues before they leak.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Service and winterise outdoor taps and irrigation',
            type: 'physical',
            description:
              'Drain outdoor taps and hoses before first frost. Frozen pipes burst and cause expensive water damage.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-12-7',
        name: 'Smoke & CO Detector Programme',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Create and maintain a detector register with all locations and dates',
            type: 'mental',
            description:
              'Log every detector: room, installation date, battery type, expiry date  detectors older than 10 years must be replaced regardless of apparent function',
            burnoutRisk: 'high',
          },
          {
            title: 'Know and communicate the procedure when an alarm sounds',
            type: 'mental',
            description:
              'Both adults and all children above age 5 should know: exit routes, meeting point, do not re-enter  review annually',
            burnoutRisk: 'high',
          },
          {
            title: 'Replace batteries in all units annually  on the same day',
            type: 'physical',
            description:
              'Choose one annual date (e.g. clocks changing); replace all batteries simultaneously  eliminates middle-of-night low-battery chirping',
            burnoutRisk: 'high',
          },
          {
            title: 'Replace expired smoke detector units proactively',
            type: 'physical',
            description:
              'Smoke detectors expire after 10 years; CO detectors after 57 years  replace before the expiry date, not after an alarm failure',
            burnoutRisk: 'high',
          },
          {
            title: 'Test all detectors monthly by pressing the test button',
            type: 'physical',
            description:
              'Press the test button on every unit; document the result; replace any unit that does not respond immediately',
            burnoutRisk: 'high',
          },
          {
            title: 'Verify CO detector placement against appliance map',
            type: 'mental',
            description:
              'CO detector required on each floor and within 13 metres of each gas appliance  verify compliance annually; add units if gaps identified',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-12-8',
        name: 'Tools & Household Equipment Management',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Annual audit: sharpen, service, and replace worn tools',
            type: 'physical',
            description:
              'Garden tools sharpened; power tool batteries tested; drill bits, saw blades, sandpaper  replace worn consumables before they fail',
            burnoutRisk: 'low',
          },
          {
            title: 'Both adults must know locations and operation of all utility shut-offs',
            type: 'mental',
            description:
              'Water stopcock, gas isolation valve, electrical consumer unit  both adults must be able to operate each independently and under stress',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain a household consumables spares kit',
            type: 'mental',
            description:
              'Light bulbs (all types for your fixtures), fuses, batteries, wall fixings, hooks, cable ties, duct tape, WD40  never run out mid-job',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain an organised tool storage system',
            type: 'mental',
            description:
              'Every tool has a named location; tools found easily at point of need prevent minor maintenance becoming a multi-day project',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain basic toolkit accessible for common repairs',
            type: 'physical',
            description:
              'Screwdrivers, hammer, pliers, tape measure, spirit level, drill, wall plugs - having tools available prevents minor issues escalating.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Store tools safely and inaccessibly to children',
            type: 'physical',
            description:
              'Locked toolbox or high shelf. Sharp tools, power tools, and chemicals must be stored where children cannot access them.',
            burnoutRisk: 'critical',
          },
        ],
      },
    ],
  },
  {
    id: 13,
    name: 'Administrative & Financial',
    icon: '📄',
    tasks: [
      {
        id: 'tpl-13-0',
        name: 'Annual Tax Return & Financial Planning',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Collect and organise tax documents from April onwards',
            type: 'physical',
            description:
              'P60s, P11Ds, invoices, expense receipts, gift aid records, capital gains records  gather from April, not January under deadline pressure',
            burnoutRisk: 'high',
          },
          {
            title: 'Engage accountant or prepare tax return',
            type: 'physical',
            description:
              'Brief accountant with complete documents by agreed deadline; if self-filing, allow 34 weeks not 34 days',
            burnoutRisk: 'high',
          },
          {
            title: 'Review and update LPAs (Lasting Power of Attorney)',
            type: 'mental',
            description:
              'Health and welfare LPAs, and property and financial LPAs  these should be in place for both adults before either is needed. Reviewing every 35 years is prudent',
            burnoutRisk: 'high',
          },
          {
            title: 'Review and update wills for both adults',
            type: 'mental',
            description:
              'Any major life change (new child, property purchase, divorce, inheritance, change in assets) warrants a will review  most people never update after initial drafting',
            burnoutRisk: 'high',
          },
          {
            title: 'Review pension contributions and annual allowances',
            type: 'mental',
            description:
              'Annual ISA allowance resets in April; pension contribution limit and tax relief efficiency  this planning window has real and recurring financial value',
            burnoutRisk: 'high',
          },
          {
            title: 'Track self-assessment filing requirements for each adult',
            type: 'mental',
            description:
              'Self-employment, rental income, PAYE with additional income, high-earner child benefit clawback  filing requirements can change year to year',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-13-1',
        name: 'Childcare Subsidy & Benefits Management',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Claim all eligible tax deductions and allowances',
            type: 'mental',
            description:
              'Marriage allowance, childcare costs, work from home allowance, pension tax relief - each requires active claiming.',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor changes to government childcare policy',
            type: 'mental',
            description:
              'Free hours expansion, eligibility criteria changes, new schemes - policy changes can save or cost hundreds per month.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Submit reconfirmation for 30 hours free childcare on time',
            type: 'physical',
            description:
              'Reconfirmation required every 3 months. Missing the deadline means losing the entitlement until reapplied - causing immediate childcare cost increase.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Track and claim child benefit correctly',
            type: 'physical',
            description:
              'High income charge threshold, opting out vs. claiming and repaying - the optimal strategy depends on individual circumstances.',
            burnoutRisk: 'high',
          },
          {
            title: 'Verify eligibility for all available childcare subsidies',
            type: 'mental',
            description:
              'Tax-free childcare, 15/30 hours free entitlement, employer vouchers, universal credit childcare element - eligibility changes with income and circumstances.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-13-2',
        name: 'Household Document Management',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Annual document audit: purge, shred, and reorganise',
            type: 'physical',
            description:
              'Shred securely expired insurance, old bank statements, outdated warranties  information hygiene reduces identity theft and confusion risk',
            burnoutRisk: 'medium',
          },
          {
            title: 'Create digital backup of all critical documents',
            type: 'physical',
            description:
              'Scan or photograph every critical document. Store in encrypted cloud storage accessible to both adults.',
            burnoutRisk: 'high',
          },
          {
            title: 'Design and maintain a document filing system',
            type: 'mental',
            description:
              'Physical and/or digital system: categories, naming conventions, retention periods, access for both adults  functional system requires consistent maintenance',
            burnoutRisk: 'high',
          },
          {
            title: 'File every important document within 48 hours of receipt',
            type: 'physical',
            description:
              'Warranties, insurance certificates, school letters, medical records, tax documents, financial statements  never accumulate a kitchen counter pile',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain an accessible emergency document pack',
            type: 'mental',
            description:
              'Passports, insurance certificates, emergency contacts, account numbers, utility emergency numbers  retrievable within 2 minutes under any conditions',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain organised physical filing system for essential documents',
            type: 'physical',
            description:
              'Birth certificates, marriage certificate, property deeds, insurance policies, medical records - all in one fireproof location with a known system.',
            burnoutRisk: 'high',
          },
          {
            title: 'Track all appliance warranties and service records',
            type: 'mental',
            description:
              'Register appliances on purchase for recall alerts; file receipts and warranty documents; track service history for resale value and fault diagnosis',
            burnoutRisk: 'medium',
          },
          {
            title: 'Track passport and ID expiry dates for all family members',
            type: 'mental',
            description:
              "All passports expiry dates in household calendar with 9-month renewal alert; children's passports expire every 5 years",
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-13-3',
        name: 'Monthly Bill & Direct Debit Management',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Chase billing errors and discrepancies in writing',
            type: 'physical',
            description:
              "Document all communications; escalate to the ombudsman if unresolved within the supplier's stated resolution timeframe",
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain a complete bill register with amounts and due dates',
            type: 'mental',
            description:
              'Every recurring payment listed: mortgage/rent, utilities, broadband, council tax, insurance, subscriptions  one register, one owner per month',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor utility consumption against prior period',
            type: 'mental',
            description:
              'Compare usage to last month and same month last year; identify unexplained increases signalling appliance faults or meter errors',
            burnoutRisk: 'medium',
          },
          {
            title: 'Review council tax banding and discount eligibility annually',
            type: 'mental',
            description:
              'Single occupancy, student, or disability discounts  check eligibility changes and apply immediately rather than retrospectively',
            burnoutRisk: 'low',
          },
          {
            title: 'Submit meter readings before billing cycle closes',
            type: 'physical',
            description:
              'Estimated billing can significantly misrepresent actual usage; submit readings monthly to avoid large true-up bills',
            burnoutRisk: 'medium',
          },
          {
            title: 'Verify all direct debits cleared at the expected amount',
            type: 'mental',
            description:
              'Monthly bank statement check: confirm each DD cleared; flag any unexpected amount changes; catch billing errors before they compound',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-13-4',
        name: 'Passport, Visa & Travel Documentation',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Check all family passport expiry dates 6 months ahead',
            type: 'mental',
            description:
              "Many countries require 6 months validity. Children's passports expire every 5 years. Renewal takes 3-10 weeks.",
            burnoutRisk: 'high',
          },
          {
            title: 'Ensure EHIC/GHIC cards are valid for European travel',
            type: 'physical',
            description:
              'Check validity and renew before travel. Free to renew but takes 2-3 weeks.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain digital and physical copies of all travel documents',
            type: 'physical',
            description:
              'Passport copies, insurance documents, booking confirmations, emergency contacts - accessible offline and in physical form.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Register with embassy or consulate for high-risk destinations',
            type: 'physical',
            description:
              'Voluntary registration enables faster consular assistance in emergencies abroad.',
            burnoutRisk: 'low',
          },
          {
            title: 'Research and apply for visas well in advance',
            type: 'physical',
            description:
              'Visa requirements change without notice. Check requirements for every destination including transit countries.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-13-5',
        name: 'School & Government Administration',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Complete and submit school consent and admin forms',
            type: 'physical',
            description:
              'Trip consent, photo consent, medical forms, emergency contact updates  re-issued annually, requiring active review not passive auto-signing',
            burnoutRisk: 'high',
          },
          {
            title: "Maintain all children's official documents",
            type: 'mental',
            description:
              'Birth certificates, NHS numbers, NI number (on issue), passport, immunisation records  stored securely and known location to both adults',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage benefit entitlements: childcare hours, child benefit, tax credits',
            type: 'mental',
            description:
              'Free hours, tax-free childcare portal, child benefit, universal credit  eligibility changes with income; mis-claiming causes penalties; underclaiming costs money',
            burnoutRisk: 'high',
          },
          {
            title: 'Track childcare invoices and funding claims',
            type: 'mental',
            description:
              'Keep records for all childcare payments; claim correctly via tax-free childcare portal or employer scheme; reconcile statements monthly',
            burnoutRisk: 'medium',
          },
          {
            title: 'Track school registration and transfer application deadlines',
            type: 'mental',
            description:
              'Primary school applications due OctoberNovember for September start; secondary transfer similarly time-critical  missing deadlines has lasting consequences',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-13-6',
        name: 'Vehicle Administration & Maintenance',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Book and attend vehicle service appointments',
            type: 'physical',
            description:
              'Follow manufacturer service schedule. Book well ahead to get convenient dates and courtesy car if needed.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Compare fuel prices and plan efficient refuelling',
            type: 'mental',
            description:
              'Never let the tank drop below quarter - emergency fuel stops cost more and add time pressure to already busy schedules.',
            burnoutRisk: 'low',
          },
          {
            title: 'Keep vehicle documents, breakdown cover, and emergency kit current',
            type: 'physical',
            description:
              'Insurance documents, breakdown membership, high-vis vest, torch, blanket, phone charger, water - all in the vehicle at all times.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain vehicle cleanliness inside and out',
            type: 'physical',
            description:
              'Children generate remarkable amounts of vehicle mess. Weekly interior tidy prevents the car becoming a secondary storage unit.',
            burnoutRisk: 'low',
          },
          {
            title: 'Monitor tyre pressure, tread depth, and condition monthly',
            type: 'physical',
            description:
              'Legal minimum tread is 1.6mm - check monthly. Under-inflated tyres waste fuel and are dangerous in wet conditions.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Track MOT, road tax, and insurance renewal dates',
            type: 'mental',
            description:
              'Set reminders 6 weeks before each expiry. Driving without valid MOT or insurance is a criminal offence.',
            burnoutRisk: 'high',
          },
        ],
      },
    ],
  },
  {
    id: 14,
    name: 'Medical & Wellbeing - Adults',
    icon: '💊',
    tasks: [
      {
        id: 'tpl-14-0',
        name: 'Adult Exercise & Physical Maintenance',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Address recurring pain or mobility issues proactively',
            type: 'physical',
            description:
              'Book physiotherapy, osteopathy, or GP appointments for persistent issues rather than adapting around pain.',
            burnoutRisk: 'high',
          },
          {
            title: 'Complete minimum 150 minutes moderate activity per week',
            type: 'physical',
            description:
              'NHS recommendation. Can be split across the week: 30 min x 5 days, or longer sessions fewer days.',
            burnoutRisk: 'high',
          },
          {
            title: 'Incorporate movement into daily routine beyond formal exercise',
            type: 'physical',
            description:
              'Walk to school, standing desk, stairs not lift, active play with children. Incidental movement supplements formal exercise.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage gym membership, class bookings, or equipment',
            type: 'physical',
            description:
              'Book classes in advance, maintain home equipment, track membership value vs. usage.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Schedule and protect exercise time in the weekly plan',
            type: 'mental',
            description:
              'Exercise is the first thing sacrificed when schedules compress. Treat it as a non-negotiable medical appointment.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Track physical health metrics periodically',
            type: 'mental',
            description:
              'Weight, blood pressure, resting heart rate. Annual baseline measurements at GP plus self-monitoring between appointments.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-14-1',
        name: 'Adult Mental Health Maintenance',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Have regular honest conversations about household load imbalance',
            type: 'mental',
            description:
              'The goal of this entire database is to enable this conversation  the absence of it is itself a symptom of unsustainable load distribution',
            burnoutRisk: 'critical',
          },
          {
            title: 'Maintain access to professional mental health support',
            type: 'mental',
            description:
              'Know the current GP, therapist, or mental health platform; keep access active and low-threshold  high-barrier access is the first thing to fail under stress',
            burnoutRisk: 'critical',
          },
          {
            title: 'Maintain access to professional mental health support',
            type: 'mental',
            description:
              "Know your GP's mental health pathway, have a therapist identified, understand waiting times. Access should be pre-established, not crisis-arranged.",
            burnoutRisk: 'high',
          },
          {
            title: "Monitor each other's stress indicators and burnout early signs",
            type: 'mental',
            description:
              "Know the early signs of the other adult's stress: withdrawal, irritability, sleep disruption, emotional flatness  notice before crisis, not after",
            burnoutRisk: 'critical',
          },
          {
            title: 'Protect individual recovery time for each adult in the weekly schedule',
            type: 'mental',
            description:
              'Both adults need regular time that is genuinely theirs  not time watching children, not interrupted household work. Schedule it as a fixed appointment',
            burnoutRisk: 'critical',
          },
          {
            title: 'Recognise signs of burnout before crisis point',
            type: 'mental',
            description:
              'Chronic exhaustion, cynicism, detachment from family, resentment of routine tasks - these are clinical burnout indicators, not character flaws.',
            burnoutRisk: 'critical',
          },
        ],
      },
      {
        id: 'tpl-14-2',
        name: 'Adult Nutrition & Dietary Health',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Address any disordered eating patterns developing under stress',
            type: 'mental',
            description:
              'Stress eating, meal skipping, emotional eating - recognise patterns early and seek support before they become entrenched.',
            burnoutRisk: 'high',
          },
          {
            title: 'Eat at the table with the family rather than standing in the kitchen',
            type: 'physical',
            description:
              "Eating while cleaning up, eating standing, eating children's leftovers - all signs that adult meals are not being treated as legitimate needs.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain adequate hydration throughout the day',
            type: 'physical',
            description:
              'Busy parents forget to drink water. Chronic mild dehydration affects concentration, mood, and energy levels.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Monitor own dietary quality amidst family feeding demands',
            type: 'mental',
            description:
              "Parents often eat children's leftovers, skip meals, or rely on quick snacks. Adult nutrition deteriorates under caregiving load.",
            burnoutRisk: 'high',
          },
          {
            title: 'Plan adult-specific meals when children eat separately',
            type: 'mental',
            description:
              'If children eat at 5pm and adults at 8pm, adult meals need their own planning. Otherwise adults default to toast and leftover fish fingers.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-14-3',
        name: 'Adult Vaccination Management',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Book and attend annual flu vaccination',
            type: 'physical',
            description:
              'Book early in autumn. Pharmacy walk-ins or GP booking. One parent being ill with flu causes 1-2 weeks of household disruption.',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain personal vaccination record',
            type: 'physical',
            description:
              'Document all vaccinations with dates and lot numbers. Required for travel, new GP registration, and some employment.',
            burnoutRisk: 'low',
          },
          {
            title: 'Research and book travel vaccinations 8 weeks before trips',
            type: 'physical',
            description:
              'Some travel vaccines require multiple doses over weeks. Last-minute booking may mean incomplete protection or trip delay.',
            burnoutRisk: 'high',
          },
          {
            title: 'Track and maintain own vaccination schedule',
            type: 'mental',
            description:
              'Flu jab annually, COVID boosters as recommended, tetanus every 10 years, travel vaccinations as needed.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-14-4',
        name: 'Annual GP Health Review',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Act on all referrals, investigations, and follow-ups',
            type: 'physical',
            description:
              'Chase referral letters; book follow-up investigations; do not assume the system will manage your care pathway  active chase is required',
            burnoutRisk: 'high',
          },
          {
            title: 'Attend all screening invitations promptly',
            type: 'physical',
            description:
              'Act on bowel screening kit, smear test, mammogram, or NHS Health Check invitation within 2 weeks of receipt',
            burnoutRisk: 'high',
          },
          {
            title: 'Book GP appointment proactively, not reactively',
            type: 'physical',
            description:
              'Availability is constrained  book 68 weeks in advance for a full health review rather than a crisis appointment',
            burnoutRisk: 'high',
          },
          {
            title: 'Book a double appointment for comprehensive discussion',
            type: 'physical',
            description:
              'Standard GP slots are 10 minutes; a full annual review requires 2025 minutes  request extended appointment at booking',
            burnoutRisk: 'medium',
          },
          {
            title: 'Prepare a comprehensive health history update for the appointment',
            type: 'mental',
            description:
              'Document changes since last visit: any new symptoms, family history developments, medications changed, lifestyle changes, mental health',
            burnoutRisk: 'high',
          },
          {
            title: 'Track which preventive screenings are due per adult',
            type: 'mental',
            description:
              'Cervical smear, bowel cancer screening invitation, breast screening, NHS Health Check  know the schedule and do not wait for recall letters that may not arrive',
            burnoutRisk: 'high',
          },
          {
            title: 'Write a complete list of concerns to bring to the appointment',
            type: 'mental',
            description:
              "Concerns that feel 'too small to mention' are often the ones that matter  write them all down and cover every item regardless of appointment pressure",
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-14-5',
        name: 'Dental Maintenance (Adults)',
        frequency: 'Bi-annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Act on dental treatment recommendations within the advised timeframe',
            type: 'mental',
            description:
              'Deferred advisory treatment consistently becomes emergency treatment  the financial and physical cost of deferral is high',
            burnoutRisk: 'high',
          },
          {
            title: 'Book and attend check-ups at 6-month intervals',
            type: 'physical',
            description:
              'Dental problems caught at check-up are categorically cheaper and less painful than problems presenting symptomatically',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain dental emergency protocol: know nearest emergency dentist',
            type: 'mental',
            description:
              'Know the NHS 111 dental pathway and locate the nearest emergency dental clinic  dental emergencies do not schedule themselves conveniently',
            burnoutRisk: 'low',
          },
          {
            title: 'Track 6-monthly check-up dates per adult',
            type: 'mental',
            description:
              'Register with a dentist and book the next appointment before leaving the current one  NHS availability is severely limited in most areas',
            burnoutRisk: 'high',
          },
          {
            title: 'Track dental insurance coverage limits and claim windows',
            type: 'mental',
            description:
              'Understand annual benefit limits, claim submission deadlines, and NHS vs. private treatment boundaries  unclaimed benefits are wasted money',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-14-6',
        name: 'Family Planning & Contraception',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Attend contraception review appointments',
            type: 'physical',
            description:
              'GP or sexual health clinic reviews, coil checks, implant replacement scheduling. Proactive management prevents unplanned pregnancy.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Discuss family planning decisions as a couple openly',
            type: 'mental',
            description:
              'Whether and when to have more children, permanent contraception options, fertility timeline. These conversations are emotionally complex and require safe space.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Manage contraception method consistently and reliably',
            type: 'physical',
            description:
              'Pill timing, prescription renewal, coil check, condom supply. Contraception management is an ongoing health task requiring consistent attention.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage fertility investigations if difficulty conceiving',
            type: 'mental',
            description:
              'GP referral, fertility clinic appointments, investigations, emotional impact. A consuming and stressful process that overlaps with all other household demands.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Research and compare contraception options together',
            type: 'mental',
            description:
              'Side effects, effectiveness, hormonal vs. non-hormonal, long-acting vs. daily. Both adults should understand the options - it should not default to one person.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-14-7',
        name: 'Prescription & Medication Management',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Collect prescription and store medication correctly',
            type: 'physical',
            description:
              'Collect from pharmacy; store at correct temperature; child-safe but adult-accessible; dispose of expired medication at pharmacy safely',
            burnoutRisk: 'high',
          },
          {
            title: 'Flag medication interactions before any new prescription',
            type: 'mental',
            description:
              'Maintain a complete medication list for every family member and share it with every prescribing clinician at every appointment',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain a complete household medication register',
            type: 'mental',
            description:
              'Every prescription for every adult and child: drug name, dose, prescriber name, repeat interval, how to order renewals  both adults must be able to manage this',
            burnoutRisk: 'high',
          },
          {
            title: 'Order repeat prescriptions 710 days before running out',
            type: 'mental',
            description:
              'Repeat prescription lead time varies by surgery from same day to 7 days; running out has real health consequences and causes work-day disruption',
            burnoutRisk: 'high',
          },
          {
            title: 'Track side effects and efficacy over time',
            type: 'mental',
            description:
              'Maintain notes between appointments; medication reviews should be based on documented observations, not recalled impressions',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-14-8',
        name: 'Return to Work After Career Break',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Assess readiness: financial need, emotional readiness, childcare availability',
            type: 'mental',
            description:
              'Returning to work is a multi-factor decision. Financial pressure alone is not sufficient if childcare is unavailable or mental health is fragile.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage identity shift from full-time carer to working parent',
            type: 'mental',
            description:
              'Guilt, excitement, exhaustion, loss of identity, new identity. The emotional transition takes 3-6 months. Be patient with yourself.',
            burnoutRisk: 'high',
          },
          {
            title: 'Plan the childcare transition gradually for child and parent',
            type: 'mental',
            description:
              'Settling-in sessions at nursery, trial runs of the morning routine, building backup childcare. Abrupt transitions fail for everyone.',
            burnoutRisk: 'high',
          },
          {
            title: 'Renegotiate household task distribution for dual-working setup',
            type: 'mental',
            description:
              'Everything that was done by the at-home parent during work hours must now be redistributed. This negotiation is frequently skipped, causing burnout.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Research returner programmes and family-friendly employers',
            type: 'mental',
            description:
              'Many large employers run specific returner programmes. Seek employers with genuine flexible working, not just policy-on-paper.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Update CV and professional profile to address career gap positively',
            type: 'physical',
            description:
              'Frame the gap around transferable skills gained: project management, budgeting, crisis management, multitasking, negotiation. These are real skills.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-14-9',
        name: 'Sleep Quality Management',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Address night waking causes (children, noise, anxiety)',
            type: 'mental',
            description:
              'Identify and systematically address the causes of broken sleep rather than accepting it as permanent.',
            burnoutRisk: 'high',
          },
          {
            title: 'Create and protect wind-down routine before bed',
            type: 'mental',
            description:
              'No screens 30 minutes before sleep, reduce lighting, avoid caffeine after 2pm. These boundaries require active defence against daily pressures.',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain consistent sleep and wake times',
            type: 'physical',
            description:
              'Weekend lie-ins of more than 1 hour disrupt circadian rhythm. Consistency improves sleep quality more than duration.',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor own sleep patterns and duration',
            type: 'mental',
            description:
              'Track sleep hours and quality weekly. Chronic sleep deprivation is the primary driver of parental burnout and is normalised dangerously.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Negotiate fair night waking distribution with co-parent',
            type: 'mental',
            description:
              'If a child wakes at night, who responds? Alternating nights or designated nights prevents one adult accumulating chronic sleep debt.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Prioritise sleep over late-night productivity when depleted',
            type: 'mental',
            description:
              'The temptation to catch up on tasks after children are in bed steals from sleep. Sleep must win when the deficit is large.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-14-10',
        name: 'Vision & Hearing Checks (Adults)',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Act on prescriptions for glasses, lenses, or hearing aids',
            type: 'physical',
            description:
              'Purchase and use prescribed aids; update prescription when changed; avoid continuing on outdated prescription',
            burnoutRisk: 'medium',
          },
          {
            title: 'Address hearing concerns without delay',
            type: 'mental',
            description:
              'Gradual hearing loss is normalised. If you frequently ask people to repeat, book an audiology assessment. Untreated hearing loss affects cognitive function.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Book and attend routine eye and hearing tests',
            type: 'physical',
            description:
              'Optometrist for vision and eye health; GP or audiologist if hearing concerns  do not wait for obvious deterioration',
            burnoutRisk: 'medium',
          },
          {
            title: 'Book eye test every 2 years minimum',
            type: 'physical',
            description:
              'Eye tests detect not just vision changes but also diabetes, glaucoma, and blood pressure issues. Free on NHS for many.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Track when each adult is next due for optometrist and audiology',
            type: 'mental',
            description:
              'Book optometrist every 2 years regardless of perceived vision stability  conditions develop gradually below detection threshold',
            burnoutRisk: 'medium',
          },
        ],
      },
    ],
  },
  {
    id: 15,
    name: 'Social & Relationship Labor',
    icon: '🤝',
    tasks: [
      {
        id: 'tpl-15-0',
        name: 'Bereavement & Grief Support',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Handle practical administration following a death',
            type: 'physical',
            description:
              "Death certificate, funeral arrangements, probate, notifying institutions, managing the deceased's property and affairs.",
            burnoutRisk: 'high',
          },
          {
            title: 'Know how to access bereavement support services',
            type: 'mental',
            description:
              "GP referral, Cruse Bereavement, Winston's Wish for children, employer EAP programmes. Know the pathways before you need them.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage ongoing grief anniversaries sensitively',
            type: 'mental',
            description:
              'Birthdays, death anniversaries, holidays - plan how to acknowledge these days. Children need permission to feel sad and to remember.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage own grief while maintaining household function',
            type: 'mental',
            description:
              'Adult bereavement while parenting requires maintaining care standards during the most difficult emotional periods.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Support children through loss of family members or pets',
            type: 'mental',
            description:
              'Age-appropriate explanation of death, managing their grief reactions, maintaining routines while allowing emotional expression.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Support partner through their grief appropriately',
            type: 'mental',
            description:
              "Each person grieves differently. Supporting a partner while managing your own grief and the children's is extraordinarily demanding.",
            burnoutRisk: 'critical',
          },
        ],
      },
      {
        id: 'tpl-15-1',
        name: 'Birthday & Gift Management',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Maintain a comprehensive birthday and anniversary calendar',
            type: 'mental',
            description:
              "Family birthdays, children's friends, teachers, neighbours, key relationships  maintained with 3-week advance alerts for every entry",
            burnoutRisk: 'high',
          },
          {
            title: "Manage children's party gift contribution logistics",
            type: 'mental',
            description:
              "School party gifts: know the family's budget, track which parties are attended, buy and wrap before the party day, include a card",
            burnoutRisk: 'medium',
          },
          {
            title: "Manage own children's birthday party logistics",
            type: 'mental',
            description:
              'Venue booking, invitations, headcount, catering, entertainment, party bags, thank-you notes  each is a mini-project within the project',
            burnoutRisk: 'high',
          },
          {
            title: 'Purchase, wrap, and send gifts before the event',
            type: 'physical',
            description:
              'Wrapping is not a 10-minute task in volume; block time for it; post in advance if sending  standard delivery fails at key calendar events',
            burnoutRisk: 'high',
          },
          {
            title: 'Research gifts in advance with knowledge of the recipient',
            type: 'mental',
            description:
              "Know each person's interests, age-appropriateness, budget, and gift history  panic buying 2 days before is expensive and signals low investment",
            burnoutRisk: 'high',
          },
          {
            title: 'Track what gifts were given previously to avoid repetition',
            type: 'mental',
            description:
              'Maintain a simple gift history log  giving the same gift twice signals low attention; it happens when gifts are bought under time pressure',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-15-2',
        name: 'Community Participation & Volunteering',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Contribute to school parent-teacher association or governing body',
            type: 'physical',
            description:
              "Attend meetings, volunteer for events, contribute to fundraising. Builds school community and gives insight into your child's educational environment.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain awareness of local community resources and services',
            type: 'mental',
            description:
              'Library programmes, community centres, free family events, food banks, support groups. Know what exists before you need it.',
            burnoutRisk: 'low',
          },
          {
            title: 'Manage commitments to avoid volunteering burnout',
            type: 'mental',
            description:
              'Saying yes to everything depletes the family. One commitment per adult per term is sustainable. More requires explicit household discussion.',
            burnoutRisk: 'high',
          },
          {
            title: 'Participate in local community groups or neighbourhood initiatives',
            type: 'physical',
            description:
              "Residents' association, neighbourhood watch, community garden, local politics. Social capital that benefits the family indirectly.",
            burnoutRisk: 'low',
          },
          {
            title: 'Support charitable causes as a family',
            type: 'mental',
            description:
              'Choose causes together, donate, volunteer as a family. Teaching children about community responsibility and privilege.',
            burnoutRisk: 'low',
          },
        ],
      },
      {
        id: 'tpl-15-3',
        name: 'Extended Family Relationship Management',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Coordinate family visits and hosting logistics',
            type: 'physical',
            description:
              'Guest room preparation, meal planning for dietary requirements, activity planning for mixed ages, managing different household rules.',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain regular contact with grandparents and extended family',
            type: 'mental',
            description:
              "Schedule video calls, visits, and updates. These relationships require active maintenance and benefit children's emotional development.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage family group communications and photo sharing',
            type: 'physical',
            description:
              'Family WhatsApp groups, photo albums, school photo orders, video compilation for distant relatives.',
            burnoutRisk: 'low',
          },
          {
            title: 'Navigate intergenerational parenting disagreements diplomatically',
            type: 'mental',
            description:
              'Grandparents may offer unsolicited advice that conflicts with current parenting approaches. Manage boundaries without damaging relationships.',
            burnoutRisk: 'high',
          },
          {
            title: 'Remember and acknowledge milestones for extended family',
            type: 'mental',
            description:
              'Birthdays, anniversaries, graduations, bereavements - the emotional labour of remembering and responding falls unevenly.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-15-4',
        name: 'Gratitude & Thank You Management',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Acknowledge and reciprocate acts of kindness from neighbours and friends',
            type: 'mental',
            description:
              'Someone brought you a meal when you were ill. Someone watched your children at short notice. Track these debts of kindness and reciprocate.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Model gratitude behaviour for children daily',
            type: 'mental',
            description:
              'Say thank you visibly, express appreciation for meals cooked, help received, time given. Children learn gratitude by observation, not instruction.',
            burnoutRisk: 'low',
          },
          {
            title: 'Organise end-of-year teacher and carer gifts',
            type: 'physical',
            description:
              'Teacher, teaching assistant, childminder, nursery staff, swimming teacher, music teacher. Budget, purchase, wrap, write card, deliver before end of term.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Purchase and maintain stock of greeting cards and stamps',
            type: 'physical',
            description:
              'Thank you cards, birthday cards, sympathy cards, congratulations cards. Having stock prevents last-minute shop trips.',
            burnoutRisk: 'low',
          },
          {
            title: 'Send thank-you notes within 1 week of receiving gifts',
            type: 'physical',
            description:
              "Children's birthday gifts, Christmas gifts, gestures of kindness. Written thanks (not just text) for significant gifts. Teach children to write their own from age 6.",
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-15-5',
        name: 'Holiday & Seasonal Tradition Management',
        frequency: 'Seasonal',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Create and maintain family traditions that build belonging',
            type: 'mental',
            description:
              'Friday movie night, Sunday walks, annual camping trip, special birthday breakfasts - traditions need deliberate creation and protection.',
            burnoutRisk: 'medium',
          },
          {
            title: "Manage children's expectations around gifts and celebrations",
            type: 'mental',
            description:
              'Christmas lists, birthday expectations, comparison with peers - teaching gratitude while managing disappointment is ongoing emotional labour.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage extended family diplomacy around holidays',
            type: 'mental',
            description:
              'Whose family hosts Christmas, navigating competing demands in blended or divorced family structures, managing expectations  this is emotionally complex invisible labour',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage extended family visit logistics',
            type: 'mental',
            description:
              'Guest bedroom preparation, dietary requirements, entertainment planning, schedule coordination, competing family expectations  emotionally and logistically complex',
            burnoutRisk: 'high',
          },
          {
            title: 'Plan seasonal holiday logistics 68 weeks in advance',
            type: 'mental',
            description:
              'Christmas, Easter, Diwali, Eid, Hanukkah, Halloween  whatever is observed; rituals require advance preparation to be meaningful rather than chaotic',
            burnoutRisk: 'high',
          },
          {
            title: 'Protect and execute child-facing rituals',
            type: 'mental',
            description:
              'Advent calendar, Christmas Eve box, Easter egg hunt  rituals create family identity and psychological security; protect them from adult logistics failures',
            burnoutRisk: 'high',
          },
          {
            title: 'Purchase seasonal supplies category by category',
            type: 'physical',
            description:
              'Decorations, seasonal food, gifts, costumes, specific ingredients  systematic category-by-category purchasing rather than a single panic shop',
            burnoutRisk: 'medium',
          },
          {
            title: 'Write, address, and send seasonal cards',
            type: 'physical',
            description:
              'Maintain an updated address book; write personalised cards rather than generic; post in advance of the expected window',
            burnoutRisk: 'low',
          },
        ],
      },
      {
        id: 'tpl-15-6',
        name: 'Neighbour & Community Relations',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Address boundary disputes and noise issues calmly and early',
            type: 'mental',
            description:
              'Overhanging trees, boundary fences, late-night noise - address politely at first occurrence. Accumulated resentment makes resolution harder.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Collect parcels for neighbours and maintain reciprocal trust',
            type: 'physical',
            description:
              'Parcel holding, spare key exchange, emergency contact exchange - practical neighbourhood reciprocity reduces household vulnerability.',
            burnoutRisk: 'low',
          },
          {
            title: 'Maintain positive relationships with immediate neighbours',
            type: 'mental',
            description:
              'Noise management, boundary maintenance, bin placement, parking courtesy - small frictions compound into disputes if not managed.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage school gate social obligations',
            type: 'mental',
            description:
              'Conversations, volunteering requests, committee invitations - the social expectations of school-gate culture are invisible but consuming.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Notify neighbours in advance of noisy works or events',
            type: 'mental',
            description:
              'A brief note before building work, a party, or a skip delivery maintains goodwill. Surprise disruption creates resentment.',
            burnoutRisk: 'low',
          },
          {
            title: 'Participate in community events and school fundraisers',
            type: 'physical',
            description:
              "Cake sales, summer fairs, parents' association meetings, community clean-ups - participation builds social capital but consumes time.",
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-15-7',
        name: 'Overnight Guest Hosting',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Brief children on guest expectations and house rules during visit',
            type: 'mental',
            description:
              'Early morning boundaries, shared bathroom protocol, polite behaviour expectations. Children need preparation for hosting as much as adults.',
            burnoutRisk: 'low',
          },
          {
            title: 'Manage household routine disruption during guest stay',
            type: 'mental',
            description:
              "Bathroom schedule, children's bedtime, morning noise levels, meal timing. The household must flex while maintaining minimum routine for children.",
            burnoutRisk: 'high',
          },
          {
            title: 'Manage post-guest reset: laundry, deep clean, routine restoration',
            type: 'physical',
            description:
              'Strip beds, wash all guest linen, clean guest areas, replenish supplies, and re-establish family routine. The hidden cost of hosting.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Plan meals accommodating guest dietary requirements',
            type: 'mental',
            description:
              'Ask about dietary needs before arrival. Shopping and meal planning for guests adds to the weekly food logistics significantly.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Prepare guest room with fresh bedding, towels, and essentials',
            type: 'physical',
            description:
              'Clean sheets, towels, toiletries, bedside water, phone charger, reading light. Guest comfort reflects household care standards.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-15-8',
        name: 'Partner / Couple Relationship Maintenance',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: "Acknowledge and express appreciation for the other adult's contributions",
            type: 'mental',
            description:
              "Specific, regular acknowledgment of each other's efforts is among the most powerful predictors of relationship satisfaction under parental load stress",
            burnoutRisk: 'critical',
          },
          {
            title: "Check in on partner's emotional state and workload",
            type: 'mental',
            description:
              'Ask how they are genuinely, not as a greeting. Notice signs of overload before they articulate it.',
            burnoutRisk: 'high',
          },
          {
            title: 'Conduct regular explicit household load check-in conversations',
            type: 'mental',
            description:
              'Twice monthly: an honest, non-defensive review of whether current load distribution is sustainable  not to assign blame but to rebalance',
            burnoutRisk: 'critical',
          },
          {
            title: 'Express appreciation for specific contributions',
            type: 'mental',
            description:
              'Name the task, acknowledge the effort. Generic thanks is less effective than specific recognition.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain physical and emotional intimacy practices',
            type: 'mental',
            description:
              'Shared household management and parenting can completely displace romantic partnership  this requires intentional maintenance, not just goodwill',
            burnoutRisk: 'critical',
          },
          {
            title: 'Plan and execute a monthly date or intentional shared experience',
            type: 'physical',
            description:
              'Book childcare; plan or book activity; maintain a romantic relationship that exists independently of the parenting partnership  without this it erodes',
            burnoutRisk: 'critical',
          },
          {
            title: 'Protect a minimum of 30 minutes of non-logistics adult conversation daily',
            type: 'mental',
            description:
              'After children sleep: this time must be actively protected from TV, phones, and household tasks  it is the minimum viable relationship investment',
            burnoutRisk: 'critical',
          },
          {
            title: 'Schedule regular date nights or couple time',
            type: 'mental',
            description:
              'Without scheduled couple time, the relationship becomes purely operational. Book babysitting and protect the time.',
            burnoutRisk: 'critical',
          },
        ],
      },
      {
        id: 'tpl-15-9',
        name: 'Social Reciprocation & Community',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Contribute to school and community events',
            type: 'physical',
            description:
              'Bake sales, volunteer reading, school fairs, neighbourhood events  individually low-cost but cumulatively significant for social capital and belonging',
            burnoutRisk: 'low',
          },
          {
            title: "Maintain awareness of friends' and family's significant events",
            type: 'mental',
            description:
              'Bereavements, illnesses, divorces, new jobs, new babies  reaching out appropriately is a relationship maintenance task, not optional social extras',
            burnoutRisk: 'high',
          },
          {
            title: 'Reciprocate hosting within a reasonable timeframe',
            type: 'mental',
            description:
              'Track social hospitality received; reciprocate roughly in proportion  letting the reciprocity gap grow creates quiet tension in friendships',
            burnoutRisk: 'medium',
          },
          {
            title: 'Respond promptly to all social invitations  within 48 hours',
            type: 'mental',
            description:
              'Delayed or non-response to social invitations is socially damaging in a way that is rarely acknowledged as consequential until relationships have deteriorated',
            burnoutRisk: 'medium',
          },
          {
            title: 'Write thank-you notes for gifts, hospitality, and favours',
            type: 'physical',
            description:
              'Written acknowledgement is culturally expected and relationship-maintaining; generic texts are not equivalent to written notes in high-value relationships',
            burnoutRisk: 'medium',
          },
        ],
      },
    ],
  },
  {
    id: 16,
    name: 'Pet Care',
    icon: '🐾',
    tasks: [
      {
        id: 'tpl-16-0',
        name: 'Daily Feeding & Exercise',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Cat enrichment and play sessions',
            type: 'physical',
            description:
              '1520 minutes daily play for indoor cats; outdoor access management; litter tray cleaned at least once daily',
            burnoutRisk: 'medium',
          },
          {
            title: 'Clean litter tray, cage, or pet area daily',
            type: 'physical',
            description:
              'Daily cleaning of animal waste areas; weekly full bedding change for caged animals; disinfect food and water areas weekly',
            burnoutRisk: 'medium',
          },
          {
            title: 'Dog walks: minimum 2 per day, appropriate duration for breed',
            type: 'physical',
            description:
              'Morning and evening minimum; duration and intensity appropriate to breed and age; adjust in extreme weather; vary routes for mental stimulation',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor appetite as a health indicator',
            type: 'mental',
            description:
              'Loss of appetite, changed eating speed, or food avoidance are among the earliest health signals  noticed only through close daily observation',
            burnoutRisk: 'medium',
          },
          {
            title: 'Monitor pet behaviour for signs of pain or illness',
            type: 'mental',
            description:
              'Lethargy, changed gait, vomiting, excessive drinking, behavioural changes  daily observation is the only way to catch early illness signals in animals',
            burnoutRisk: 'high',
          },
          {
            title: 'Prepare and serve correct meals at scheduled times',
            type: 'physical',
            description:
              'Measure correct portions; ensure fresh water available at all times; clean bowls between meals; monitor food and water intake',
            burnoutRisk: 'medium',
          },
          {
            title: 'Track feeding schedule, portion size, and dietary requirements',
            type: 'mental',
            description:
              'Know correct meal timing, portion size calibrated to current weight, any dietary restrictions or medical dietary requirements',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-16-1',
        name: 'Grooming & Hygiene Management',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Book and attend professional grooming appointments',
            type: 'physical',
            description:
              'Long-coated breeds need professional grooming every 68 weeks; good groomers book up  plan 34 weeks ahead',
            burnoutRisk: 'medium',
          },
          {
            title: 'Brush pet teeth 23 times per week',
            type: 'physical',
            description:
              'Pet dental disease is the most common preventable veterinary condition  daily brushing ideal; 23x per week minimum',
            burnoutRisk: 'medium',
          },
          {
            title: 'Conduct at-home brushing, nail checks, and ear inspection',
            type: 'physical',
            description:
              'Regular brushing for coat health and shedding management; nail checks to avoid overgrowth; ear inspection for wax build-up or infection signs',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain current knowledge of breed-specific grooming requirements',
            type: 'mental',
            description:
              'Grooming frequency, coat type, professional grooming intervals, nail growth rate, ear cleaning needs  highly variable by breed',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage seasonal shedding impact on household',
            type: 'physical',
            description:
              'Spring and autumn heavy shedding: increased vacuuming frequency, lint rollers on upholstery, sofa covers  protect household hygiene',
            burnoutRisk: 'low',
          },
        ],
      },
      {
        id: 'tpl-16-2',
        name: 'Pet Emergency Preparedness',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Ensure pet insurance covers emergency treatment adequately',
            type: 'mental',
            description:
              'Emergency vet bills can exceed several thousand pounds. Check policy excess, annual limits, and exclusions annually.',
            burnoutRisk: 'high',
          },
          {
            title: 'Keep pet medical records and vaccination certificates accessible',
            type: 'physical',
            description:
              'Required for emergency vet visits, boarding, travel, and insurance claims. Store with household documents.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Know common household toxins dangerous to pets',
            type: 'mental',
            description:
              'Chocolate, grapes, lilies, antifreeze, xylitol, certain houseplants - awareness prevents accidental poisoning.',
            burnoutRisk: 'high',
          },
          {
            title: 'Know nearest 24-hour emergency vet location and route',
            type: 'mental',
            description:
              "In an emergency at 2am, you need to know exactly where to go. Programme the address, check the route, confirm it's still operating annually.",
            burnoutRisk: 'high',
          },
          {
            title: 'Know signs of common pet emergencies',
            type: 'mental',
            description:
              'Bloat, chocolate ingestion, rat poison, road traffic accident, seizures - recognise when to call the vet immediately vs. monitor at home.',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain pet first aid kit',
            type: 'physical',
            description:
              'Bandages, antiseptic, tick remover, saline, emergency vet number. Separate from human first aid kit.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-16-3',
        name: 'Pet End-of-Life & Bereavement',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Arrange cremation or burial according to local regulations',
            type: 'physical',
            description:
              'Pet crematorium, garden burial (check local rules), communal cremation. Make the decision in advance if possible, not under acute grief.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Cancel insurance, microchip registration, and veterinary records',
            type: 'physical',
            description:
              'Administrative closure: cancel direct debits, notify vet, update microchip database. Receiving renewal reminders after a death is painful.',
            burnoutRisk: 'low',
          },
          {
            title: 'Decide as a family about getting another pet with appropriate timing',
            type: 'mental',
            description:
              'Not immediately. Allow the grief period. The "replacement pet" pressure from children requires gentle management. Some families benefit from waiting months.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Make euthanasia decision with veterinary guidance when appropriate',
            type: 'mental',
            description:
              'The hardest decision a pet owner makes. Discuss with vet, consider home euthanasia for less stress. Do not let children witness if they are too young.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Recognise signs of declining quality of life in aging pets',
            type: 'mental',
            description:
              'Mobility loss, appetite decline, pain indicators, withdrawal. Veterinary quality-of-life assessment guides the difficult decision timing.',
            burnoutRisk: 'high',
          },
          {
            title: 'Support children through pet loss with age-appropriate honesty',
            type: 'mental',
            description:
              'Use real words: died, not "went to sleep" or "went away". Allow grief, create a memorial, share memories. For many children this is their first experience of death.',
            burnoutRisk: 'critical',
          },
        ],
      },
      {
        id: 'tpl-16-4',
        name: 'Pet Supplies & Holiday Boarding',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: "Brief boarding provider fully on the animal's needs",
            type: 'mental',
            description:
              'Diet, medication, routine, behavioural quirks, emergency contacts, vet details  incomplete briefing compromises welfare',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor and reorder pet supplies before running out',
            type: 'mental',
            description:
              'Food, treats, litter, bedding, flea treatment, medication  track stock levels and reorder on a 2-week buffer',
            burnoutRisk: 'medium',
          },
          {
            title: 'Post-holiday reintegration: monitor for stress and health changes',
            type: 'physical',
            description:
              'Some pets show post-boarding stress behaviours or contract kennel cough  monitor behaviour and health for 4872 hours',
            burnoutRisk: 'low',
          },
          {
            title: 'Research and book boarding 46 weeks before family holidays',
            type: 'mental',
            description:
              'Good kennels, catteries, and pet sitters fill up 46 weeks ahead in peak holiday season  late booking leaves poor options',
            burnoutRisk: 'high',
          },
          {
            title: 'Settle pet in and confirm arrangements with boarding provider',
            type: 'physical',
            description:
              'In-person handover; verify all supplies and documents are transferred; confirm collection date and time',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-16-5',
        name: 'Pet Training & Behavioural Management',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Address behavioural issues before they become entrenched',
            type: 'mental',
            description:
              'Jumping, barking, food aggression, separation anxiety - early intervention with a professional trainer is more effective and cheaper.',
            burnoutRisk: 'high',
          },
          {
            title: 'Clean up after pet in all environments',
            type: 'physical',
            description:
              'Garden, walks, accidents in the house - immediate cleanup prevents hygiene issues and neighbour complaints.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain consistent training commands across all family members',
            type: 'mental',
            description:
              'Inconsistent commands confuse animals and undermine training. All adults and children must use the same words and rules.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage pet-child interaction safety continuously',
            type: 'mental',
            description:
              'Never leave young children unsupervised with any animal. Teach gentle handling. Monitor stress signals in the animal.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Socialise pet appropriately with other animals and people',
            type: 'physical',
            description:
              "Regular positive exposure to other dogs, children, visitors. Poor socialisation creates reactive behaviour that limits the family's activities.",
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-16-6',
        name: 'Veterinary Health Management',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Book and attend annual veterinary health check',
            type: 'physical',
            description:
              "Prepare a list of observations for the vet; manage the pet's transport stress; take notes during the consultation",
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain flea, tick, and worm prevention on correct schedule',
            type: 'mental',
            description:
              'Treatment frequency varies by product and season  lapsed treatment creates household infestation risk affecting children and adults',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage acute illness and emergency vet visits',
            type: 'physical',
            description:
              'Identify emergency signs; know nearest 24-hour veterinary clinic; manage the high stress and high cost of acute veterinary care under pressure',
            burnoutRisk: 'high',
          },
          {
            title: 'Register the pet with a new vet if household relocates',
            type: 'physical',
            description:
              'Transfer health records; register promptly to ensure continuous preventive care  do not wait until the animal is ill',
            burnoutRisk: 'low',
          },
          {
            title: 'Review and renew pet insurance annually',
            type: 'mental',
            description:
              "Compare premiums at renewal; ensure coverage is appropriate for the pet's age and growing health history; do not auto-renew without review",
            burnoutRisk: 'medium',
          },
          {
            title: 'Track all vaccination and health check schedules',
            type: 'mental',
            description:
              "Core vaccinations, annual health check, flea and tick treatment intervals, worm treatment intervals  maintain a pet health file parallel to children's",
            burnoutRisk: 'high',
          },
        ],
      },
    ],
  },
  {
    id: 17,
    name: 'Digital & Subscription Management',
    icon: '💻',
    tasks: [
      {
        id: 'tpl-17-0',
        name: 'Device Maintenance & Data Backup',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Maintain a household device inventory with age and warranty details',
            type: 'mental',
            description:
              'Every device in the home: type, age, warranty expiry, expected replacement year  prevents emergency unplanned replacements',
            burnoutRisk: 'medium',
          },
          {
            title: "Manage children's educational apps, platforms, and login credentials",
            type: 'mental',
            description:
              'School portals, homework apps, reading platforms  maintain login credentials, update payment information, troubleshoot access issues before they affect learning',
            burnoutRisk: 'medium',
          },
          {
            title: 'Organise and back up the family photo archive proactively',
            type: 'mental',
            description:
              'Thousands of photos across multiple devices with no organisation is among the most common household data risks  deduplicate, organise by year, back up to at least two locations',
            burnoutRisk: 'high',
          },
          {
            title: 'Run software and firmware updates on all household devices monthly',
            type: 'physical',
            description:
              'Phones, tablets, laptops, router, smart home devices  updates are security patches, not optional improvements',
            burnoutRisk: 'high',
          },
          {
            title: 'Test backup restore process annually',
            type: 'physical',
            description:
              'A backup that cannot be restored is worthless  annual test restore of at least one device to confirm the process works',
            burnoutRisk: 'high',
          },
          {
            title: 'Verify automatic backup is functioning on all critical devices',
            type: 'mental',
            description:
              'Check that cloud backup is active, current (within 24 hours), and includes the right data  backup that has not been tested does not exist',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-17-1',
        name: 'Family Digital Presence & Privacy',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Audit existing photos of children posted across all platforms',
            type: 'physical',
            description:
              'Review Facebook, Instagram, WhatsApp status, LinkedIn. Remove any that reveal school, daily routine, or location patterns. Predators use publicly posted data.',
            burnoutRisk: 'high',
          },
          {
            title: "Establish a family policy on posting children's images online",
            type: 'mental',
            description:
              'Both parents must agree. Consider: faces shown?, location tags?, school uniform visible?, public or friends-only? Once posted, control is permanently lost.',
            burnoutRisk: 'critical',
          },
          {
            title: "Manage children's digital footprint from birth",
            type: 'mental',
            description:
              'Email address reserved, domain name consideration, awareness that everything posted becomes part of their permanent digital identity.',
            burnoutRisk: 'medium',
          },
          {
            title: "Request extended family respect the family's posting policy",
            type: 'mental',
            description:
              'Grandparents sharing photos on Facebook without permission is the most common breach. Have the conversation explicitly and check periodically.',
            burnoutRisk: 'high',
          },
          {
            title: 'Review privacy settings on all family social media accounts quarterly',
            type: 'physical',
            description:
              'Platform privacy defaults change frequently. Quarterly review of who can see what, friend list audit, app permissions review.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-17-2',
        name: 'Family Photo & Memory Management',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Back up phone photos to secure cloud storage monthly',
            type: 'physical',
            description:
              'Phone loss or failure without backup means losing irreplaceable family photos. Automate if possible.',
            burnoutRisk: 'high',
          },
          {
            title: 'Organise and curate family photos by event and date',
            type: 'mental',
            description:
              'Unorganised photo libraries become unsearchable. Monthly organisation prevents a backlog that never gets addressed.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Print or create photo books of key milestones',
            type: 'physical',
            description:
              'Digital photos are invisible unless deliberately surfaced. Annual photo books create tangible family memories.',
            burnoutRisk: 'low',
          },
          {
            title: 'Share selected photos with extended family regularly',
            type: 'physical',
            description:
              'Grandparents and distant family value regular photo updates. Establish a sustainable sharing routine.',
            burnoutRisk: 'low',
          },
        ],
      },
      {
        id: 'tpl-17-3',
        name: 'Home Network & WiFi Management',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: "Configure and maintain children's device restrictions",
            type: 'mental',
            description:
              'App store purchase limits, content filtering, bedtime device lockout - technical setup and ongoing management as children grow.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage smart home devices and automations',
            type: 'physical',
            description:
              'Smart lights, heating, doorbell, speakers - each needs firmware updates, battery checks, and troubleshooting.',
            burnoutRisk: 'low',
          },
          {
            title: 'Monitor internet speed and troubleshoot connectivity issues',
            type: 'physical',
            description:
              'Slow internet affects homework, remote work, and streaming. Test speed monthly and contact provider if below contracted speed.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Update router firmware and review connected devices',
            type: 'physical',
            description:
              'Outdated firmware is a security risk. Review connected devices for unknown connections.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-17-4',
        name: 'Monthly Subscription Audit',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Cancel or downgrade unused or over-priced subscriptions',
            type: 'physical',
            description:
              'Cancellation processes are deliberately friction-heavy  complete each fully; confirm cancellation by email; check the next billing cycle for confirmation',
            burnoutRisk: 'medium',
          },
          {
            title: 'Categorise subscriptions by value and usage',
            type: 'mental',
            description:
              "Entertainment, productivity, children's apps, cloud storage, news, fitness  assess whether actual usage justifies each cost",
            burnoutRisk: 'medium',
          },
          {
            title: 'Identify and consolidate duplicate services',
            type: 'mental',
            description:
              'Multiple cloud storage services, two music streaming accounts, overlapping TV packages  identify and consolidate to reduce unnecessary cost',
            burnoutRisk: 'low',
          },
          {
            title: 'Research alternatives where current subscription cost is high',
            type: 'mental',
            description:
              'Annual vs. monthly billing (typically 2040% cheaper); family plans vs. individual; bundled services that replace multiple singles',
            burnoutRisk: 'low',
          },
          {
            title: 'Review all active subscriptions against the bank statement',
            type: 'mental',
            description:
              'Check for: duplicate services, unused subscriptions, price increases without notification, free trials that have converted to paid, services billing to forgotten cards',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-17-5',
        name: 'Online Shopping & Delivery Management',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Compare prices and reviews before significant purchases',
            type: 'mental',
            description:
              'Impulse purchasing under time pressure leads to overspending. For items over a threshold, research before buying.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage returns within return windows',
            type: 'physical',
            description:
              'Incorrect sizes, faulty items, changed minds - track return deadlines and complete returns before they expire.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Track all outstanding orders and expected delivery dates',
            type: 'mental',
            description:
              'Multiple active orders from different retailers create a tracking burden. Missed deliveries require rescheduling and complaint management.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-17-6',
        name: 'Parental Controls & Screen Time Management',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Conduct ongoing age-appropriate digital safety education',
            type: 'mental',
            description:
              'Blocking alone is insufficient; children need active education on privacy, strangers online, content quality, cyberbullying, and digital balance  ongoing, not one talk',
            burnoutRisk: 'high',
          },
          {
            title: "Implement and test parental controls from the child's account perspective",
            type: 'physical',
            description:
              'Screen time limits, content filters, app approvals, purchase restrictions  test each control by logging in as the child, not just configuring as the admin',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain consistent rules between both adults around devices',
            type: 'mental',
            description:
              'Both adults must apply the same device rules  inconsistency is exploited immediately by children and creates the worst possible outcome: rules without effect',
            burnoutRisk: 'high',
          },
          {
            title: 'Research age-appropriate content controls per device and platform',
            type: 'mental',
            description:
              'Each device and app has different parental control implementations  achieving consistent household standards requires active setup across every platform',
            burnoutRisk: 'high',
          },
          {
            title: 'Review weekly screen time reports and discuss with child',
            type: 'mental',
            description:
              'Use device screen time data to inform conversations about digital balance  review the data before the conversation, not during it under conflict pressure',
            burnoutRisk: 'high',
          },
          {
            title: 'Update controls as children age and needs change',
            type: 'mental',
            description:
              'Controls appropriate for a 5-year-old are wrong for a 10-year-old  review and revise at each birthday as a minimum; more frequently if concerns arise',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-17-7',
        name: 'Password & Account Security Management',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Audit password strength and uniqueness quarterly',
            type: 'mental',
            description:
              'Weak or reused passwords represent genuine financial and identity theft exposure  password auditing is a real household security task',
            burnoutRisk: 'high',
          },
          {
            title: 'Enable two-factor authentication on all financial accounts',
            type: 'physical',
            description:
              'Banking, investments, email, cloud storage, government accounts  2FA is the single most effective account security measure available',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain a shared household password manager for all accounts',
            type: 'mental',
            description:
              'Both adults must have access to all household accounts  single-adult account access is a critical single point of failure if that adult is unavailable',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain emergency access to all household digital accounts',
            type: 'mental',
            description:
              'If the primary account holder is incapacitated, can the other adult access banking, utilities, insurance, cloud storage? Document access credentials securely.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Manage account access as family circumstances change',
            type: 'mental',
            description:
              'Children gaining device access, household members leaving, new services set up  access should be actively managed, not accumulated organically',
            burnoutRisk: 'medium',
          },
          {
            title: 'Update passwords immediately after any suspected breach',
            type: 'physical',
            description:
              'Monitor HaveIBeenPwned; update all affected accounts immediately; check for unusual account activity in the following 72 hours',
            burnoutRisk: 'high',
          },
        ],
      },
    ],
  },
  {
    id: 18,
    name: 'Emergency Preparedness',
    icon: '🚨',
    tasks: [
      {
        id: 'tpl-18-0',
        name: 'Emergency Contact List Management',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Brief every babysitter and new caregiver before leaving them alone',
            type: 'mental',
            description:
              'Any adult left in charge must receive: emergency list, full home address with postcode for emergency services, and a medical summary for each child',
            burnoutRisk: 'high',
          },
          {
            title: 'Compile and maintain a comprehensive emergency contact list',
            type: 'mental',
            description:
              'GP, dentist, paediatrician, nearest A&E, school, key family contacts, utility emergency numbers, insurance claims lines, plumber, electrician',
            burnoutRisk: 'high',
          },
          {
            title: 'Ensure children know their own home address from age 4',
            type: 'mental',
            description:
              'Children should be able to tell emergency services their home address  practise this verbally regularly',
            burnoutRisk: 'medium',
          },
          {
            title: 'Store in two formats: printed on fridge and digital in shared notes',
            type: 'physical',
            description:
              'Printed copy in a consistent known location; digital shared note accessible to both adults offline if possible  dual format ensures access in any scenario',
            burnoutRisk: 'high',
          },
          {
            title: 'Update the list within 30 days of any change in service providers',
            type: 'mental',
            description:
              'New GP, new school, new insurer  stale emergency contact lists are actively dangerous; update promptly, not eventually',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-18-1',
        name: 'Emergency Supply Inventory',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Annual expiry audit of all emergency supplies',
            type: 'physical',
            description:
              'Check bottled water (replace every 18 months), food tins (per label date), batteries (3-year shelf life), medications  rotate into regular household use',
            burnoutRisk: 'medium',
          },
          {
            title: 'Include critical medications in emergency kit with current expiry',
            type: 'mental',
            description:
              'Spare EpiPen, asthma inhaler, daily prescription medications  emergency kit copies, checked and in-date. Critical for families with medical requirements',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain a 72-hour household emergency supply',
            type: 'mental',
            description:
              '72-hour minimum per person: 4 litres water/day, non-perishable food, torch, batteries, cash, medications, warm layers, radio',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain a waterproof grab-bag with essential documents',
            type: 'physical',
            description:
              'Passports, insurance documents, account numbers, medical records for children, household emergency contacts  waterproof container, accessible within 2 minutes',
            burnoutRisk: 'high',
          },
          {
            title: 'Replenish emergency supplies immediately after any use',
            type: 'mental',
            description:
              'After using emergency supplies in an actual or near-emergency event, restock within 1 week  do not leave the kit depleted',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-18-2',
        name: 'First Aid Kit Maintenance & Training',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Know how to administer CPR and the Heimlich manoeuvre',
            type: 'mental',
            description:
              'Choking and cardiac arrest are household emergencies  practise CPR at refresher training; discuss choking response with all adults annually',
            burnoutRisk: 'high',
          },
          {
            title: 'Know the 999 vs. 111 vs. GP vs. A&E decision tree',
            type: 'mental',
            description:
              'This decision requires active knowledge; review the NHS guide annually; discuss with children in age-appropriate terms as they grow',
            burnoutRisk: 'high',
          },
          {
            title: 'Locate the first aid kit and audit contents quarterly',
            type: 'physical',
            description:
              'Verify contents against a standard checklist; replace expired items; restock depleted consumables  do not discover gaps during an emergency',
            burnoutRisk: 'medium',
          },
          {
            title:
              'Maintain a standard kit: plasters, gauze, bandages, gloves, antiseptic, eye wash, thermal blanket',
            type: 'physical',
            description:
              'Standard kit minimum; household-specific additions for known conditions: EpiPen, asthma inhaler, antihistamine, medical tape',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain current paediatric first aid certification for at least one adult',
            type: 'mental',
            description:
              'At least one adult should hold current paediatric first aid certification  courses recertify every 3 years; childminders are legally required to hold this',
            burnoutRisk: 'high',
          },
          {
            title: 'Store kit in a location known by all adults and caregivers',
            type: 'mental',
            description:
              'Both adults and any regular babysitter or caregiver must know exactly where the first aid kit is  ideally in the same location permanently',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-18-3',
        name: 'Home Evacuation & Emergency Plan',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Agree and mark a family meeting point outside the home',
            type: 'mental',
            description:
              "A specific external meeting point that every family member can reach independently  lamp post, neighbour's gate, corner of the street",
            burnoutRisk: 'high',
          },
          {
            title: 'Assign emergency responsibilities to each adult',
            type: 'mental',
            description:
              'Who calls 999; who takes which child; who grabs the emergency document pack; who checks other bedrooms  ambiguity in an actual emergency costs lives',
            burnoutRisk: 'high',
          },
          {
            title: 'Both adults must demonstrate ability to operate all utility shut-offs',
            type: 'physical',
            description:
              'Gas isolation valve, electrical consumer unit, water stopcock  not just know where they are; physically show the other adult the operation',
            burnoutRisk: 'high',
          },
          {
            title: 'Practice a fire drill annually with all children',
            type: 'physical',
            description:
              'A practised drill completes in under 2 minutes; an unpracticed one fails under the stress of an actual alarm  practice is non-negotiable',
            burnoutRisk: 'high',
          },
          {
            title: 'Walk all exit routes with all adults and children',
            type: 'physical',
            description:
              'Practice every exit route for fire including at night; identify which window can be safely exited; walk the route, do not just describe it',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-18-4',
        name: 'Household Security Management',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Brief children on personal safety appropriate to age',
            type: 'mental',
            description:
              'Stranger awareness, knowing home address and parent phone number, what to do if lost, how to call emergency services.',
            burnoutRisk: 'high',
          },
          {
            title: 'Ensure adequate external lighting for security',
            type: 'physical',
            description:
              'Motion-sensor lights on driveways and entrances. Replace bulbs promptly - darkness invites opportunistic crime.',
            burnoutRisk: 'low',
          },
          {
            title: 'Manage key copies and access control',
            type: 'mental',
            description:
              'Track who has house keys: cleaners, neighbours, family. Change locks after lost keys or relationship changes.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Review and maintain home alarm or security system',
            type: 'physical',
            description:
              'Test alarm, check batteries, update codes periodically. Ensure all adults know how to arm, disarm, and respond to alerts.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Test all door and window locks monthly',
            type: 'physical',
            description:
              'Locks can fail gradually. Test every external door and accessible window. Replace or repair before a security event.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-18-5',
        name: 'Power Outage Preparedness',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Have backup heating and cooking plan for extended outages',
            type: 'mental',
            description:
              'Camping stove, extra blankets, thermos flasks for hot water. Winter power outages with children require advance planning.',
            burnoutRisk: 'high',
          },
          {
            title: 'Know location of stopcock, electricity main switch, and gas shutoff',
            type: 'mental',
            description:
              'Both adults must know how to shut off water, electricity, and gas in an emergency. Test annually.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Maintain phone power bank charged and accessible',
            type: 'physical',
            description:
              'Communication during power outages depends on charged devices. Keep a power bank charged at all times.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain torch and battery supply in accessible locations',
            type: 'physical',
            description:
              'One torch per floor minimum. Check batteries quarterly. Children should know where torches are kept.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-18-6',
        name: 'Severe Weather Preparedness',
        frequency: 'Seasonal',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Maintain awareness of flood risk and response plan',
            type: 'mental',
            description:
              'If in a flood-risk area: sandbags, valuables elevated, insurance documentation accessible, evacuation route known.',
            burnoutRisk: 'high',
          },
          {
            title: 'Plan alternative school routes during weather disruption',
            type: 'mental',
            description:
              'Snow, flooding, fallen trees - know 2-3 alternative routes and have a decision framework for when to keep children home.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Prepare for extreme heat events',
            type: 'physical',
            description:
              'Fans, blackout blinds, hydration supplies, knowing signs of heat stroke in children. Climate change makes this increasingly relevant.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Prepare home for storm warnings',
            type: 'physical',
            description:
              'Secure garden furniture, close windows, move vehicles from under trees, charge devices, fill water containers.',
            burnoutRisk: 'high',
          },
        ],
      },
    ],
  },
  {
    id: 19,
    name: 'Transport & Commute Management',
    icon: '🚗',
    tasks: [
      {
        id: 'tpl-19-0',
        name: 'Bicycle & Scooter Management',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Ensure and enforce helmet use for every ride',
            type: 'physical',
            description:
              'Correctly fitted helmet, replaced after any impact, sized up as the child grows. Non-negotiable for every journey.',
            burnoutRisk: 'critical',
          },
          {
            title: "Maintain children's bicycles and scooters in safe condition",
            type: 'physical',
            description:
              'Brake function, tyre pressure, chain lubrication, handlebar height, seat height - check monthly and before any road use.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage scooter safety and age-appropriate riding rules',
            type: 'mental',
            description:
              "Pavement only, dismount at roads, speed limits near pedestrians. Children's scooter control is often overestimated by parents.",
            burnoutRisk: 'high',
          },
          {
            title: 'Plan and practise safe cycling routes to school',
            type: 'physical',
            description:
              'Cycle together multiple times before allowing independent cycling. Identify and mitigate every hazard point on the route.',
            burnoutRisk: 'high',
          },
          {
            title: 'Secure storage for bicycles and prevent theft',
            type: 'physical',
            description:
              'Lock bikes at home and at school. Record frame numbers and photograph each bike for insurance and police reports.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Teach road safety and cycling proficiency age-appropriately',
            type: 'mental',
            description:
              'Progress from pavements to quiet roads to Bikeability training. Road sense develops over years and cannot be rushed.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-19-1',
        name: 'Daily Commute & School Run Logistics',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Coordinate carpool arrangements and rotations',
            type: 'mental',
            description:
              'Manage carpool schedules with other families: who drives which day, handling cancellations, ensuring car seats are transferred.',
            burnoutRisk: 'high',
          },
          {
            title: 'Ensure correct car seats installed for each journey',
            type: 'physical',
            description:
              'Different children need different seats. Swapping between vehicles requires correct installation every time.',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain backup transport plan for breakdowns or disruption',
            type: 'mental',
            description:
              "If the car won't start, if the bus is cancelled, if the road is flooded - every regular journey needs a Plan B that doesn't require improvisation.",
            burnoutRisk: 'high',
          },
          {
            title: "Manage children's behaviour and safety during journeys",
            type: 'mental',
            description:
              'Seatbelt compliance, sibling conflict in the car, road safety on foot. Every journey is a supervision task, not just transport.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage parking permits and school zone restrictions',
            type: 'mental',
            description:
              'Resident permits, school drop-off zones, parking fines - one missed renewal or wrong parking costs money and time.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage public transport passes and top-ups',
            type: 'physical',
            description:
              "Ensure bus/train passes are valid and topped up. Children's passes have age-based expiry that requires renewal.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Plan optimal route accounting for traffic and weather',
            type: 'mental',
            description:
              'Check traffic apps, weather forecast, and roadworks before departure. Route may need to change daily.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-19-2',
        name: 'Public Transport Navigation',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Budget for transport costs across all family members',
            type: 'mental',
            description:
              'Fuel, parking, bus fares, train tickets, cycling maintenance - total monthly transport cost is often underestimated.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain familiarity with backup transport routes',
            type: 'mental',
            description:
              'If the usual bus route is disrupted, know the alternative. Check transport apps before departure during disruption periods.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage season tickets and travel card renewals',
            type: 'physical',
            description:
              'Annual season tickets require renewal planning. Compare costs: season ticket vs. pay-as-you-go vs. cycling.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Plan journeys with young children accounting for pushchair access',
            type: 'mental',
            description:
              'Not all buses are accessible, not all stations have lifts. Route planning with a pushchair requires specific research.',
            burnoutRisk: 'high',
          },
          {
            title: 'Teach children public transport skills age-appropriately',
            type: 'mental',
            description:
              'Reading bus numbers, understanding timetables, tapping Oyster cards, journey planning. Builds independence progressively.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-19-3',
        name: 'Travel & Holiday Transport Planning',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Manage jet lag and routine disruption for children after travel',
            type: 'mental',
            description:
              'Gradual time zone adjustment, maintaining sleep routines, re-establishing normal schedule within 2-3 days of return.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Pack travel entertainment and comfort items',
            type: 'physical',
            description:
              'Audiobooks, snacks, games, comfort toys, travel pillows, sick bags. A well-prepared car journey is bearable; an unprepared one is miserable.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Plan journey breaks and child-friendly stops for long trips',
            type: 'mental',
            description:
              'Children need breaks every 2 hours maximum. Identify service stations with play areas, changing facilities, and food options.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Prepare travel document checklist and verify before departure',
            type: 'mental',
            description:
              'Passports, boarding passes, hotel confirmations, insurance, EHIC, medication, emergency contacts - create a checklist and verify the night before.',
            burnoutRisk: 'high',
          },
          {
            title: 'Research and book airport transfers, car hire, or rail tickets early',
            type: 'physical',
            description:
              'Early booking reduces cost significantly. Airport parking, family railcards, advance tickets - plan before prices rise.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-19-4',
        name: 'Vehicle Cleaning & Readiness',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Check fuel/charge level and plan refuelling around schedule',
            type: 'physical',
            description:
              'Never start Monday with an empty tank. Weekend refuel prevents rushed weekday detours.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Clean car windows and mirrors for visibility safety',
            type: 'physical',
            description:
              'Dirty windscreens in low sun or rain cause dangerous visibility reduction. Clean inside and outside weekly.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Clear vehicle of accumulated clutter weekly',
            type: 'physical',
            description:
              "Children's artwork, snack wrappers, water bottles, forgotten toys - a weekly vehicle reset prevents gradual chaos.",
            burnoutRisk: 'low',
          },
          {
            title: 'Maintain in-car entertainment and comfort for children',
            type: 'physical',
            description:
              'Working aux cables, charged tablets, audiobook library, car-appropriate toys. A prepared car journey is a calm car journey.',
            burnoutRisk: 'low',
          },
          {
            title: 'Restock vehicle emergency and convenience supplies',
            type: 'physical',
            description:
              'Tissues, wipes, plastic bags, spare clothes for young children, phone charger, umbrella - maintain the vehicle kit.',
            burnoutRisk: 'low',
          },
        ],
      },
    ],
  },
  {
    id: 20,
    name: 'Household Communication & Information Systems',
    icon: '📱',
    tasks: [
      {
        id: 'tpl-20-0',
        name: 'Family Communication Hub',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: "Brief arriving parent on day's events and decisions needed",
            type: 'mental',
            description:
              'When one parent arrives home, a 5-minute verbal handover prevents information gaps that cause duplicate effort or missed tasks.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain central household noticeboard or digital board',
            type: 'physical',
            description:
              'Permission slips, appointment letters, event flyers, school menus - one location where all household paper lives until actioned.',
            burnoutRisk: 'high',
          },
          {
            title: "Maintain master contact list for all children's friends' parents",
            type: 'mental',
            description:
              'Playdate invitations, party RSVPs, emergency contacts, carpool coordination - all require parent contact details. Build and maintain the list.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage school app notifications and class group chats',
            type: 'mental',
            description:
              'ClassDojo, Seesaw, ParentMail, WhatsApp parent groups - multiple communication channels require daily monitoring.',
            burnoutRisk: 'high',
          },
          {
            title: 'Process incoming post and school bag contents daily',
            type: 'physical',
            description:
              'Open all letters, sort into action/file/bin. Empty school bags completely. Undiscovered permission slips miss deadlines.',
            burnoutRisk: 'high',
          },
          {
            title: 'Respond to school communications within 24 hours',
            type: 'mental',
            description:
              'Emails from teachers, Class Dojo messages, payment requests, trip permissions - delayed responses cause follow-up chasing.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-20-1',
        name: 'Household Asset & Inventory Tracking',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'File and digitise all warranty and receipt documents',
            type: 'physical',
            description:
              'Major purchase receipts, warranty cards, guarantee certificates. When the washing machine fails at 23 months, you need the 24-month warranty proof immediately.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain inventory of high-value household items with serial numbers',
            type: 'physical',
            description:
              'Electronics, jewellery, bicycles, musical instruments. Photograph each item with serial number visible. Essential for insurance claims after theft or fire.',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain spare parts and consumables stock for key appliances',
            type: 'physical',
            description:
              'Vacuum bags, water filter cartridges, fridge water filters, dishwasher salt, washing machine cleaner. Running out disables the appliance.',
            burnoutRisk: 'low',
          },
          {
            title: 'Review contents insurance valuation annually',
            type: 'mental',
            description:
              'Total household contents value increases as items are acquired. Underinsurance means partial payout on a total-loss claim. Update sum insured annually.',
            burnoutRisk: 'high',
          },
          {
            title: 'Track appliance ages and anticipated replacement timelines',
            type: 'mental',
            description:
              'Boiler: 10-15 years. Washing machine: 8-12 years. Fridge: 10-15 years. Anticipating replacement prevents emergency purchasing at inflated prices.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-20-2',
        name: 'Household Knowledge Base',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: "Document children's medical history in one accessible location",
            type: 'mental',
            description:
              'Vaccination records, allergy details, past illnesses, specialist reports, medication history. Required at every new medical appointment.',
            burnoutRisk: 'high',
          },
          {
            title: 'Document household operating procedures for backup carers',
            type: 'physical',
            description:
              'Bedtime routine steps, food preferences, medication locations, alarm codes, pet feeding. A grandparent or babysitter should be able to run the house from written instructions.',
            burnoutRisk: 'high',
          },
          {
            title: 'Keep running list of household improvements and repairs needed',
            type: 'mental',
            description:
              'Dripping tap, squeaky door, missing tile, broken blind - maintain a list and batch-address periodically rather than forgetting.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain appliance manuals and warranty documents',
            type: 'physical',
            description:
              'Digital or physical filing of every appliance manual. When the dishwasher shows error code E4, you need the manual immediately.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Record tradesperson contacts and service history',
            type: 'mental',
            description:
              'Plumber, electrician, locksmith, roofer, boiler engineer - record names, numbers, quality assessment, and dates of work.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-20-3',
        name: 'Household Lists & Inventory Management',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Maintain gift idea list throughout the year',
            type: 'mental',
            description:
              'Note gift ideas when mentioned casually. Birthday and Christmas shopping under time pressure produces poor gifts and overspending.',
            burnoutRisk: 'low',
          },
          {
            title: 'Maintain household chore rota visible to all family members',
            type: 'physical',
            description:
              'Published rota: who does what, when. Visible accountability reduces the invisible manager burden.',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain running home improvement and repair list',
            type: 'mental',
            description:
              'Dripping tap, squeaky hinge, missing grout, broken blind. Document everything; batch-address quarterly.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain running shopping list accessible to both adults',
            type: 'physical',
            description:
              'Shared digital list that both adults and older children can add to. When something runs low, it goes on the list immediately.',
            burnoutRisk: 'medium',
          },
          {
            title: "Track children's clothing sizes and upcoming needs",
            type: 'mental',
            description:
              'Current sizes for each child, items approaching too-small, seasonal needs list. Prevents emergency shopping under time pressure.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Track household consumables replacement cycles',
            type: 'mental',
            description:
              'Cleaning products, toiletries, batteries, lightbulbs, bin bags - know the consumption rate and buy before running out.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-20-4',
        name: 'Mail & Package Management',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Collect, open, and sort all incoming post daily',
            type: 'physical',
            description:
              'Bills, letters, junk mail, school communications, official documents. Sort into: action required, file, recycle. Do not let post accumulate unopened.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage junk mail reduction and unsubscribe from unwanted catalogues',
            type: 'physical',
            description:
              'Register with Mail Preference Service, opt out of unaddressed mail, unsubscribe from catalogues. Reduces daily processing volume.',
            burnoutRisk: 'low',
          },
          {
            title: 'Process action-required mail within 48 hours',
            type: 'mental',
            description:
              'Bills to pay, forms to complete, appointments to book, renewals to action. Delay turns simple tasks into urgent crises.',
            burnoutRisk: 'high',
          },
          {
            title: 'Process returns and manage refund tracking',
            type: 'physical',
            description:
              'Repackage items, print return labels, arrange collection or drop-off, track refund processing. Return windows expire - act within 48 hours of deciding to return.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Track incoming package deliveries and manage failed deliveries',
            type: 'physical',
            description:
              'Multiple active orders from different retailers. Track delivery dates, arrange redelivery for missed packages, manage safe-place instructions.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-20-5',
        name: 'Shared Calendar Management',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Add recurring commitments and review annually',
            type: 'mental',
            description:
              'Swimming lessons, music practice, bin collection day, meter reading dates - enter all recurring items once and verify at start of each term/year.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Add travel time to all off-site appointments',
            type: 'mental',
            description:
              'A 3pm appointment that requires 30 minutes travel means leaving at 2:25. Without travel time in the calendar, scheduling creates false availability.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Colour-code entries by category and family member',
            type: 'physical',
            description:
              'Visual distinction between work, school, medical, social, and household tasks enables quick scanning and conflict detection.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Resolve calendar conflicts within 24 hours',
            type: 'mental',
            description:
              'When two commitments overlap, one adult must resolve it. Unresolved conflicts become day-of crises.',
            burnoutRisk: 'high',
          },
          {
            title: 'Sync work calendars with household shared calendar',
            type: 'physical',
            description:
              'Work meetings, travel, late finishes - all must be visible on the household calendar to enable accurate planning.',
            burnoutRisk: 'high',
          },
          {
            title: 'Update shared calendar with all new commitments immediately',
            type: 'physical',
            description:
              'Every appointment, playdate, deadline, and delivery must go into the shared calendar at the point of commitment, not later.',
            burnoutRisk: 'critical',
          },
        ],
      },
      {
        id: 'tpl-20-6',
        name: 'Weekly Family Briefing',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Assign age-appropriate chores for the week to each child',
            type: 'mental',
            description:
              'Named tasks, clear expectations, review at end of week. Builds responsibility and reduces adult workload over time.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Confirm external caregiver schedules for the week',
            type: 'mental',
            description:
              "Childminder, cleaner, gardener, tutor - confirm each person's schedule for the week. Don't assume recurring arrangements are unchanged.",
            burnoutRisk: 'high',
          },
          {
            title: "Identify and communicate the week's critical deadlines",
            type: 'mental',
            description:
              'Permission slip due Tuesday, dentist Wednesday, direct debit Thursday - surface the non-negotiable deadlines at the start of the week.',
            burnoutRisk: 'high',
          },
          {
            title: "Identify the week's highest-stress day and plan accordingly",
            type: 'mental',
            description:
              "Every week has one day that's harder than the others. Identify it in advance and reduce other demands on that day.",
            burnoutRisk: 'high',
          },
          {
            title: 'Prepare and share weekly schedule summary with all family members',
            type: 'physical',
            description:
              'A printed or digital weekly overview posted in the kitchen: who is where, when, who is collecting whom. Visual reference reduces daily questions.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Review meal plan with all family members for the week',
            type: 'mental',
            description:
              'Reduces daily "what\'s for dinner?" negotiations. Children who know the plan resist less at mealtimes.',
            burnoutRisk: 'medium',
          },
        ],
      },
    ],
  },
  {
    id: 21,
    name: 'Personal Admin & Self-Care',
    icon: '🧘',
    tasks: [
      {
        id: 'tpl-21-0',
        name: 'Adult Grooming & Appearance Management',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Book and attend haircuts on regular schedule',
            type: 'physical',
            description:
              'Adults deprioritise own grooming when household demands are high. Neglecting personal appearance affects professional credibility and self-esteem.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain and replace personal clothing as needed',
            type: 'physical',
            description:
              'Adults in caregiving roles often wear the same worn-out clothes for years. Assess wardrobe seasonally and budget for replacements.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain work wardrobe appropriate for professional role',
            type: 'physical',
            description:
              'Assess work clothing seasonally. Worn or ill-fitting professional clothing affects career perception.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage personal toiletries and products inventory',
            type: 'physical',
            description:
              'Contact lenses, skincare, deodorant, razors - running out causes morning disruption. Maintain a minimum 2-week buffer.',
            burnoutRisk: 'low',
          },
          {
            title: 'Schedule dentist and optician appointments for self',
            type: 'physical',
            description:
              "Adults deprioritise their own health appointments in favour of children's. Book alongside children's appointments for efficiency.",
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-21-1',
        name: 'Adult Personal Development & Downtime',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Communicate own needs clearly to partner and family',
            type: 'mental',
            description:
              'Unspoken needs become resentment. Articulate what you need to function sustainably - rest, help, time, acknowledgement.',
            burnoutRisk: 'high',
          },
          {
            title: 'Engage in at least one activity purely for personal enjoyment',
            type: 'physical',
            description:
              'Not exercise for health, not socialising for obligation - one activity that exists solely because it brings joy.',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain at least one friendship actively',
            type: 'mental',
            description:
              'Adult friendships atrophy without deliberate maintenance. Schedule a monthly call, coffee, or activity.',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor own stress levels and burnout indicators',
            type: 'mental',
            description:
              'Irritability, insomnia, resentment, loss of motivation, physical symptoms - recognise the signs in yourself before others point them out.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Protect at least 2 hours of personal hobby or leisure time per week',
            type: 'mental',
            description:
              'Reading, exercise, creative pursuits, socialising - personal fulfilment is not selfish, it is sustainability. Schedule it or lose it.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Protect phone-free time during family interactions',
            type: 'mental',
            description:
              'Devices fragment attention. Designate phone-free periods during meals, bedtime, and weekend activities.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-21-2',
        name: 'Adult Social Life Maintenance',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Build new friendships through shared parenting contexts',
            type: 'mental',
            description:
              'School gate friendships, NCT groups, local parent meetups. These relationships provide practical support and emotional solidarity.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain friendships that predate parenthood',
            type: 'mental',
            description:
              'Pre-parent friendships provide identity continuity. They require extra effort but are worth preserving.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Recognise social isolation and take action before it deepens',
            type: 'mental',
            description:
              "If you can't name 3 people you could call in a crisis, your support network needs rebuilding. This is a priority, not a luxury.",
            burnoutRisk: 'critical',
          },
          {
            title: 'Say no to social obligations that deplete rather than restore',
            type: 'mental',
            description:
              'Not every invitation is restorative. Protect energy by declining events that feel obligatory rather than enjoyable.',
            burnoutRisk: 'high',
          },
          {
            title: 'Schedule social activities independently from partner',
            type: 'physical',
            description:
              'Each adult needs social connection outside the household. A monthly outing with friends requires planning and childcare coordination.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-21-3',
        name: 'Adult Wardrobe Management',
        frequency: 'Seasonal',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Audit wardrobe seasonally and identify gaps',
            type: 'mental',
            description:
              "Adults defer own clothing needs for years. Assess what fits, what's worn, what's missing. Budget for basics and replacements.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Budget for own clothing as a legitimate household expense',
            type: 'mental',
            description:
              'Adults - especially primary carers - often exclude their own clothing from the household budget. This is unsustainable and affects self-esteem.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain capsule wardrobe for work and social occasions',
            type: 'mental',
            description:
              "A small number of versatile, quality pieces reduces daily decision fatigue and ensures you're always presentable. Quality over quantity.",
            burnoutRisk: 'low',
          },
          {
            title: 'Rotate seasonal clothing and store off-season items properly',
            type: 'physical',
            description:
              'Winter coats, summer dresses, layering pieces. Clean before storing. Vacuum bags for bulky items. Moth protection for woollens.',
            burnoutRisk: 'low',
          },
        ],
      },
      {
        id: 'tpl-21-4',
        name: 'Career & Professional Development',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Evaluate flexible working arrangements periodically',
            type: 'mental',
            description:
              "Hybrid working, compressed hours, term-time only, job share - reassess what's possible and optimal as children's needs change.",
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain professional skills and training currency',
            type: 'mental',
            description:
              'Parenting demands can cause professional stagnation. Allocate time for learning even during intensive caregiving periods.',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain updated CV and professional profile',
            type: 'physical',
            description:
              'Keep CV current even if not job-seeking. Opportunities arise unexpectedly and a stale CV costs them.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage work-life boundary setting proactively',
            type: 'mental',
            description:
              'Leaving work on time, not checking emails during family time, using annual leave fully - each boundary requires active defence.',
            burnoutRisk: 'high',
          },
          {
            title: 'Network and maintain professional relationships',
            type: 'mental',
            description:
              'Professional isolation increases during intensive parenting years. Maintain 2-3 key professional relationships actively.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Review career trajectory and satisfaction quarterly',
            type: 'mental',
            description:
              'Is the current role sustainable with household demands? Are there flexible working options not yet explored?',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-21-5',
        name: 'Digital Wellbeing & Boundaries (Adults)',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Audit app screen time report weekly and set personal limits',
            type: 'physical',
            description:
              'Most adults vastly underestimate their screen time. Weekly review creates awareness and accountability.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Establish technology-free spaces in the home',
            type: 'physical',
            description:
              'Bedrooms device-free, dining table phone-free. Physical rules are easier to maintain than willpower-based ones.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Limit news and social media consumption to defined windows',
            type: 'mental',
            description:
              'Doom-scrolling and constant news checking degrade mental health. Set specific times for news consumption.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage notification settings to reduce interruptions',
            type: 'physical',
            description:
              'Only essential notifications should ping. Everything else should be checked intentionally, not reactively.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Model the digital behaviour you expect from children',
            type: 'mental',
            description:
              'If you check your phone during dinner, children learn that dinner is interruptible. Consistency between rules and modelling.',
            burnoutRisk: 'high',
          },
          {
            title: 'Unsubscribe from unnecessary email lists regularly',
            type: 'physical',
            description:
              'Email overwhelm is a real cognitive drain. Monthly unsubscribe session reduces daily processing burden.',
            burnoutRisk: 'low',
          },
        ],
      },
      {
        id: 'tpl-21-6',
        name: 'Financial Independence & Planning',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Maintain individual savings independent of joint accounts',
            type: 'mental',
            description:
              'Financial independence within a partnership is healthy. Both adults should have accessible individual funds.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Review and update personal insurance cover',
            type: 'mental',
            description:
              'Income protection, critical illness, life insurance - cover that protects the individual and the family if they cannot work.',
            burnoutRisk: 'high',
          },
          {
            title: 'Review personal pension contributions and projections',
            type: 'mental',
            description:
              'Especially important for the adult who reduced working hours for childcare. Career breaks create pension gaps that compound over decades.',
            burnoutRisk: 'high',
          },
          {
            title: 'Track career earnings trajectory and negotiate pay appropriately',
            type: 'mental',
            description:
              'Particularly for the primary caregiver: ensure salary keeps pace with market rate. Caregiving years should not permanently suppress earning potential.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-21-7',
        name: 'Protected Personal Time (Unicorn Space)',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: "Arrange childcare coverage to enable partner's personal time",
            type: 'mental',
            description:
              "Both adults must actively facilitate the other's personal time. This is not permission-seeking - it is mutual investment in each other's wellbeing.",
            burnoutRisk: 'high',
          },
          {
            title: 'Identify and name one activity that is purely for personal fulfilment',
            type: 'mental',
            description:
              'Not exercise for health, not socialising out of obligation - something that makes you interesting and fulfilled as an individual. Music, art, writing, learning, creating.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Protect personal time from guilt, interruption, and erosion',
            type: 'mental',
            description:
              'The pull to use personal time for household tasks is powerful. Resist it. The household will survive one hour without your management.',
            burnoutRisk: 'high',
          },
          {
            title: 'Review whether personal time is actually happening each month',
            type: 'mental',
            description:
              'Track whether scheduled personal time was taken or sacrificed. Consistent sacrifice is a burnout trajectory that must be corrected.',
            burnoutRisk: 'high',
          },
          {
            title: 'Schedule personal time in the shared calendar as non-negotiable',
            type: 'physical',
            description:
              'If it is not in the calendar with the same status as a work meeting, it will be displaced by household demands every single time.',
            burnoutRisk: 'critical',
          },
        ],
      },
    ],
  },
  {
    id: 22,
    name: 'Hospitality & Home Events',
    icon: '🎉',
    tasks: [
      {
        id: 'tpl-22-0',
        name: 'Adult Social Hosting',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Coordinate childcare during adult social events',
            type: 'mental',
            description:
              'Babysitter booking, bedtime routine briefing, and backup plan if the sitter cancels.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage alcohol and non-alcoholic options for guests',
            type: 'physical',
            description:
              'Stock a range including quality non-alcoholic alternatives. Never pressure guests to drink. Designated driver consideration.',
            burnoutRisk: 'low',
          },
          {
            title: 'Manage whole-house presentation before guests arrive',
            type: 'physical',
            description:
              'The pressure to present a tidy, welcoming home adds a full cleaning session on top of food preparation.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Plan activities or conversation beyond just eating together',
            type: 'mental',
            description:
              'Board games, garden activities, themed evenings. Hosting is richer when it includes shared experience beyond a meal.',
            burnoutRisk: 'low',
          },
          {
            title: 'Plan and prepare meals for dinner guests',
            type: 'physical',
            description:
              'Menu planning considering dietary requirements, shopping, cooking, table setting, and post-dinner cleaning.',
            burnoutRisk: 'high',
          },
          {
            title: 'Send thank-you messages and reciprocate invitations',
            type: 'mental',
            description:
              'Social reciprocity requires tracking: who hosted last, who is owed an invitation. Letting the balance drift creates awkwardness.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-22-1',
        name: 'Childhood Magic & Wonder Creation',
        frequency: 'Seasonal',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Create magical moments for milestone events',
            type: 'mental',
            description:
              "First day of school doorstep photos, birthday morning room decoration, half-birthday surprises. These moments don't happen spontaneously - they are planned by one adult.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage the Santa/Tooth Fairy truth transition age-appropriately',
            type: 'mental',
            description:
              "When the child starts questioning, handle with sensitivity. Protect younger siblings' belief. Transition from believing to being part of the magic for others.",
            burnoutRisk: 'high',
          },
          {
            title: 'Photograph and document magic moments for future memories',
            type: 'physical',
            description:
              'Capture the look on their face when they find Easter eggs, the letter to Santa, the lost tooth in the pillow. These photos become the most treasured.',
            burnoutRisk: 'low',
          },
          {
            title: 'Plan and execute Tooth Fairy, Santa Claus, and Easter Bunny rituals',
            type: 'mental',
            description:
              'Letters, gifts under pillows, stockings, carrot for reindeer, footprints in flour. Each ritual requires conceiving the narrative, planning the details, and executing without being caught.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Prepare advent calendars and countdown activities',
            type: 'physical',
            description:
              'Fill advent calendar daily (24 small gifts or activities), manage excitement levels, create anticipation without over-promising.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Source, hide, and wrap gifts without children discovering',
            type: 'physical',
            description:
              'Purchase and store gifts where children cannot find them. Wrap after bedtime. Manage delivery packaging that reveals contents. This is a multi-week stealth operation.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-22-2',
        name: "Children's Birthday Party Planning",
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Clean and prepare venue before and after party',
            type: 'physical',
            description:
              'If hosting at home: deep clean, set up decorations, prepare food, manage the event, then complete post-party restoration.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage dietary requirements of all attending children',
            type: 'mental',
            description:
              'Collect allergy and dietary information from all parents. Provide safe alternatives. One missed allergy is a medical emergency.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Manage post-party gift acknowledgement',
            type: 'mental',
            description:
              'Help child write or draw thank-you notes. Model gratitude. Keep a gift log to remember who gave what.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Plan party concept, budget, and guest list 6 weeks ahead',
            type: 'mental',
            description:
              'Venue, theme, catering, entertainment, invitations, party bags - each decision cascades into logistics. Last-minute parties are expensive and stressful.',
            burnoutRisk: 'high',
          },
          {
            title: 'Prepare party bags and thank-you notes',
            type: 'physical',
            description:
              'Assembly of party bags, cake distribution, and sending thank-you messages afterwards.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Purchase and wrap birthday gifts',
            type: 'physical',
            description:
              "The child's own gifts plus gifts for attending friends' parties throughout the year. Track whose party is when.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Research and book venue or entertainment early',
            type: 'physical',
            description:
              'Popular venues and entertainers book 2-3 months ahead. Soft play, outdoor venues, magicians, face painters - research and compare.',
            burnoutRisk: 'high',
          },
          {
            title: 'Send invitations and track RSVPs',
            type: 'physical',
            description:
              'Digital or physical invitations 3-4 weeks ahead. Chase non-responders. Final numbers needed for catering and party bags.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-22-3',
        name: 'Holiday Season Management',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Coordinate with extended family on visiting schedule',
            type: 'mental',
            description:
              'Who visits whom, when, for how long. Managing multiple family obligations during a short holiday period requires diplomatic negotiation.',
            burnoutRisk: 'high',
          },
          {
            title: 'Decorate home appropriately for the season',
            type: 'physical',
            description:
              'Tree, decorations, advent calendars, outdoor lights - children expect seasonal transformation. Storage, setup, and removal each take hours.',
            burnoutRisk: 'medium',
          },
          {
            title: "Manage children's excitement and behaviour through holiday season",
            type: 'mental',
            description:
              "Sugar, late nights, routine disruption, gift anticipation - children's behaviour deteriorates through December. Manage expectations proactively.",
            burnoutRisk: 'high',
          },
          {
            title: 'Manage post-holiday cleanup and decoration storage',
            type: 'physical',
            description:
              'Take down decorations, pack carefully, label boxes, dispose of tree, return to normal household operation.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Plan and budget gift purchasing across all recipients',
            type: 'mental',
            description:
              'Children, partner, extended family, teachers, childminder - create a master gift list with budget allocation per person.',
            burnoutRisk: 'high',
          },
          {
            title: 'Plan holiday meal logistics: menu, shopping, preparation timeline',
            type: 'mental',
            description:
              'Christmas or equivalent celebration meal for extended family requires multi-day preparation planning. Work backward from serving time.',
            burnoutRisk: 'high',
          },
          {
            title: 'Purchase and wrap all gifts before the final week',
            type: 'physical',
            description:
              'Last-minute shopping is more expensive, lower quality, and adds stress. Complete by mid-December.',
            burnoutRisk: 'high',
          },
          {
            title: 'Write and send holiday cards or family updates',
            type: 'physical',
            description:
              'Physical cards, digital updates, or family newsletter. Maintaining connections requires annual effort.',
            burnoutRisk: 'low',
          },
        ],
      },
      {
        id: 'tpl-22-4',
        name: 'School & Community Event Contributions',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Bake or prepare items for school fundraisers',
            type: 'physical',
            description:
              'Cake sales, biscuit decorating, themed food - these requests come frequently and always on busy weeks.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Donate to and participate in school charity events',
            type: 'physical',
            description:
              'Non-uniform days, sponsored events, collection drives. Each requires money, preparation, or physical participation.',
            burnoutRisk: 'low',
          },
          {
            title: 'Manage class gift collections for teachers',
            type: 'mental',
            description:
              'End-of-term teacher gifts, collection coordination, card signing. Often falls to one parent who manages for the whole class.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Prepare costumes for themed school days',
            type: 'physical',
            description:
              'World Book Day, Halloween, charity days, cultural celebrations - last-minute costume creation is a recurring stress point.',
            burnoutRisk: 'high',
          },
          {
            title: 'Prepare harvest festival, food bank, or charity donations',
            type: 'physical',
            description:
              'Specific items requested by school with short notice. Add to shopping list when the request arrives, not the night before.',
            burnoutRisk: 'low',
          },
        ],
      },
    ],
  },
  {
    id: 23,
    name: 'Seasonal & Weather Management',
    icon: '🌦️',
    tasks: [
      {
        id: 'tpl-23-0',
        name: 'Autumn Household Preparation',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Check and replace draught excluders and window seals',
            type: 'physical',
            description:
              'Heating efficiency drops dramatically with air leaks around doors and windows. Fix before heating season begins.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Clear gardens of summer equipment and prepare for wet season',
            type: 'physical',
            description:
              'Store outdoor toys, drain paddling pools, clean and oil garden tools. Left-out equipment degrades over winter.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Deep clean gutters and check roof drainage',
            type: 'physical',
            description:
              'Autumn leaves block gutters and downpipes. Blocked drainage causes water damage to walls and foundations over winter.',
            burnoutRisk: 'high',
          },
          {
            title: 'Ensure all outdoor lighting works before darker evenings',
            type: 'physical',
            description:
              'Security lights, path lights, porch light. Replace bulbs and check timers before clocks go back.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Stock up on cold and flu remedies before illness season',
            type: 'physical',
            description:
              "Paracetamol (adult and child), ibuprofen, thermometer, honey, tissues, vapour rub. Don't shop for medicine when ill.",
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-23-1',
        name: 'Back-to-School September Preparation',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Label every item of clothing, equipment, and stationery',
            type: 'physical',
            description:
              'Iron-on labels, permanent marker, shoe labels. Unlabelled items disappear within the first week. This is tedious but non-negotiable.',
            burnoutRisk: 'medium',
          },
          {
            title: "Manage child's anxiety about new class, teacher, or school year",
            type: 'mental',
            description:
              'Acknowledge nervousness as normal, arrange playdates with new classmates before term, visit school grounds, maintain reassuring routine.',
            burnoutRisk: 'high',
          },
          {
            title: "Meet new teachers and understand new year's expectations",
            type: 'mental',
            description:
              'Attend meet-the-teacher events, read the year group newsletter, understand homework expectations, communication channels, and key dates for the term.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Purchase all required school supplies from the school list',
            type: 'physical',
            description:
              "Stationery, textbooks, art supplies, calculator, PE kit, school bag. Cross-reference the school's list item by item. Don't assume last year's supplies are adequate.",
            burnoutRisk: 'high',
          },
          {
            title: 'Re-establish school-year sleep routine 2 weeks before term starts',
            type: 'mental',
            description:
              'Summer bedtimes drift by 1-2 hours. Shift by 15 minutes every 2 days. Starting on September 1st is too late.',
            burnoutRisk: 'high',
          },
          {
            title: 'Register for new academic year extracurricular activities',
            type: 'physical',
            description:
              'Club sign-ups, music lessons, sports teams often happen in the first week. Spaces fill immediately. Have preferences decided before term starts.',
            burnoutRisk: 'high',
          },
          {
            title: 'Review and update school emergency contacts, medical forms, and permissions',
            type: 'physical',
            description:
              'Schools require updated forms at the start of each year. Phone numbers, medical conditions, allergy updates, photo permissions, pickup authorisations.',
            burnoutRisk: 'high',
          },
          {
            title: 'Try on all uniform items and replace outgrown pieces before term',
            type: 'physical',
            description:
              'Children grow over summer. Every uniform item must be tried on in August. Popular sizes sell out in late August - buy early.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-23-2',
        name: 'Clocks & Daylight Transition Management',
        frequency: 'Bi-annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: "Adjust children's bedtime routine gradually before clock change",
            type: 'mental',
            description:
              'Shift bedtime by 10-15 minutes per day for a week before the clocks change. Abrupt changes create a week of sleep disruption.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Adjust commute and outdoor activity timing for daylight changes',
            type: 'mental',
            description:
              'Dark mornings require reflective clothing for school walks. Dark evenings change after-school outdoor play options.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Update all non-automatic clocks and timers',
            type: 'physical',
            description:
              'Oven, microwave, car, heating timer, manual watches. Incorrect heating timers waste energy for days before someone notices.',
            burnoutRisk: 'low',
          },
        ],
      },
      {
        id: 'tpl-23-3',
        name: 'Spring Refresh & Household Reset',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Assess winter damage to exterior: fences, paths, render, roof',
            type: 'mental',
            description:
              'Walk the property exterior after winter. Note frost damage, storm damage, and wear requiring repair before summer.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Open windows and air the house after winter closure',
            type: 'physical',
            description:
              'Winter humidity, cooking moisture, and reduced ventilation create stale air. Spring airing cycle resets indoor air quality.',
            burnoutRisk: 'low',
          },
          {
            title: 'Plan and begin garden planting schedule',
            type: 'physical',
            description:
              'Seed sowing, planting times, lawn feeding, hedge trimming schedule. Each has a narrow optimal window.',
            burnoutRisk: 'low',
          },
          {
            title: 'Reset household cleaning schedule for longer daylight hours',
            type: 'mental',
            description:
              'More visible dust in brighter rooms, outdoor cleaning becomes possible, barbecue cleaning. Adjust the routine for the season.',
            burnoutRisk: 'low',
          },
          {
            title: 'Service lawnmower and garden equipment before growing season',
            type: 'physical',
            description:
              'Oil, sharpen blades, replace spark plugs, check fuel. First-cut-of-the-year failure is entirely preventable with pre-season service.',
            burnoutRisk: 'low',
          },
        ],
      },
      {
        id: 'tpl-23-4',
        name: 'Summer Household Preparation',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Manage increased pest activity during warm months',
            type: 'mental',
            description:
              'Ants, wasps, flies, moths - warm weather increases pest pressure. Proactive measures (screens, sealed food, clean bins) reduce reactive problems.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Plan outdoor water safety measures for children',
            type: 'mental',
            description:
              'Paddling pool supervision, pond covers, water table safety. Drowning risk increases dramatically in summer months.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Prepare garden and outdoor areas for family use',
            type: 'physical',
            description:
              'Clean outdoor furniture, check trampoline safety, set up paddling pool area, ensure shade options.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Service air conditioning or fans before heatwave season',
            type: 'physical',
            description:
              "Clean filters, test function, stock replacement filters. Demand for AC service peaks in July when it's too late.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Stock sun protection and insect repellent',
            type: 'physical',
            description:
              'Check sunscreen expiry dates from last year. SPF degrades over time. Buy fresh each season.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-23-5',
        name: 'Winter Household Preparation',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Check and maintain chimney and fireplace if used',
            type: 'physical',
            description:
              'Annual chimney sweep before first use. Carbon monoxide risk from blocked flues is life-threatening.',
            burnoutRisk: 'high',
          },
          {
            title: "Ensure adequate heating and draft-proofing in children's bedrooms",
            type: 'physical',
            description:
              'Bedroom temperature 16-20°C for sleeping children. Draft excluders, window insulation, appropriate duvets by tog rating.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Insulate pipes and protect outdoor taps from freezing',
            type: 'physical',
            description:
              'Lagging on exposed pipes, outdoor tap covers, drain outdoor hoses. Burst pipes from frost cause catastrophic water damage.',
            burnoutRisk: 'high',
          },
          {
            title: 'Service boiler and bleed radiators before heating season',
            type: 'physical',
            description:
              'Book boiler service in August-September. Bleed all radiators. Check thermostatic valves work. Cold snaps with a broken boiler are a household emergency.',
            burnoutRisk: 'high',
          },
          {
            title: 'Stock winter supplies: salt, de-icer, warm layers',
            type: 'physical',
            description:
              'Road salt for paths, de-icer for car, thermal layers for children. Available in October; sold out by December.',
            burnoutRisk: 'medium',
          },
        ],
      },
    ],
  },
  {
    id: 24,
    name: 'External Service & Provider Management',
    icon: '🔨',
    tasks: [
      {
        id: 'tpl-24-0',
        name: 'Babysitter & Occasional Carer Management',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Book babysitters well in advance for key dates',
            type: 'physical',
            description:
              "New Year's Eve, Valentine's Day, summer Saturday nights - high-demand dates require 3-4 weeks advance booking.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Debrief babysitter on return and note any issues',
            type: 'mental',
            description:
              'What went well, any difficulties, what time children actually slept. Information helps improve future sitter briefings.',
            burnoutRisk: 'low',
          },
          {
            title: 'Pay fairly and on time to retain good sitters',
            type: 'physical',
            description:
              'Check local going rates. Pay promptly. Good babysitters are in demand - underpaying loses them to other families.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Prepare comprehensive briefing notes for babysitters',
            type: 'physical',
            description:
              'Bedtime routine, food restrictions, emergency contacts, medication, screen rules, alarm codes. Written notes, not just verbal.',
            burnoutRisk: 'high',
          },
          {
            title: 'Recruit and vet regular babysitters',
            type: 'mental',
            description:
              'DBS check, references, first aid knowledge, experience with children of similar ages. Build a roster of 2-3 trusted sitters.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-24-1',
        name: 'Childminder & Nursery Relationship',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: "Attend nursery parents' evenings and development reviews",
            type: 'physical',
            description:
              "Engage with the child's development observations. Ask questions. Align home and nursery approaches.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain daily communication with childcare providers',
            type: 'mental',
            description:
              'Morning handover of mood, sleep, medication, dietary notes. Afternoon collection debrief on activities, behaviour, incidents.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage transition between childcare settings',
            type: 'mental',
            description:
              'Nursery to school, childminder change, room transitions within nursery - each transition requires preparation, settling-in visits, and emotional support.',
            burnoutRisk: 'high',
          },
          {
            title: 'Provide required items: nappies, wipes, spare clothes, sunscreen',
            type: 'physical',
            description:
              'Nurseries require parents to supply consumables. Running low causes calls to bring supplies mid-workday.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Track and pay nursery fees on time',
            type: 'physical',
            description:
              "Late payment may affect the child's place. Set up direct debit or calendar reminders for payment dates.",
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-24-2',
        name: 'Cleaner & Domestic Help Management',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Maintain relationship and address issues promptly',
            type: 'mental',
            description:
              'Quality feedback, schedule changes, bonus at Christmas, birthday acknowledgement. Good household help is hard to find and worth retaining.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage payment, holiday cover, and tax obligations',
            type: 'physical',
            description:
              'Regular domestic workers may create employer obligations. Payroll, holiday pay, employer liability insurance - check legal requirements.',
            burnoutRisk: 'high',
          },
          {
            title: 'Provide clear written instructions and expectations',
            type: 'physical',
            description:
              'Product locations, priority areas, things not to touch, alarm codes, key management. Verbal instructions get forgotten.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Recruit, interview, and onboard household help',
            type: 'mental',
            description:
              'Finding reliable household help: references, trial period, clear expectations, fair pay, written agreement on duties and hours.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-24-3',
        name: 'Tradesperson Relationship Management',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Check qualifications, insurance, and registration before hiring',
            type: 'mental',
            description:
              'Gas Safe registration, NICEIC for electricians, public liability insurance. Unqualified work is dangerous and may void home insurance.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Get multiple quotes for non-emergency work',
            type: 'mental',
            description:
              'Three quotes minimum for jobs over a budget threshold. Compare scope of work not just price. Cheapest is rarely best.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain records of all work done with dates and guarantees',
            type: 'physical',
            description:
              'Written records of what was done, when, by whom, guarantee period. Essential for insurance claims and future work.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain vetted list of reliable tradespeople',
            type: 'mental',
            description:
              'Plumber, electrician, locksmith, roofer, glazier, painter. Build the list through recommendations before you need emergency callout.',
            burnoutRisk: 'high',
          },
          {
            title: 'Review online and word-of-mouth before engaging new tradespeople',
            type: 'mental',
            description:
              'Checkatrade, Google reviews, personal recommendations. Verify recent reviews and look for patterns in complaints.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Supervise work quality and address issues before final payment',
            type: 'physical',
            description:
              'Inspect completed work thoroughly. Raise issues during the job, not after final payment when leverage is lost.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-24-4',
        name: 'Tutor & Specialist Provider Management',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Facilitate home practice between sessions',
            type: 'physical',
            description:
              'Piano practice, reading homework from tutor, speech therapy exercises - the parent must supervise and encourage between sessions.',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor progress and value for money',
            type: 'mental',
            description:
              'Are the lessons producing results? Is the child engaged? Regular review prevents paying for ineffective services indefinitely.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Research, select, and onboard tutors or specialists',
            type: 'mental',
            description:
              'Music teacher, sports coach, speech therapist, occupational therapist - vet qualifications, DBS checks, references, and teaching approach.',
            burnoutRisk: 'high',
          },
          {
            title: 'Schedule sessions and manage cancellations',
            type: 'physical',
            description:
              'Weekly sessions need calendar blocking. Cancellation policies, makeup lessons, holiday scheduling.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-24-5',
        name: 'Utility Supplier Management',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Compare tariffs and switch supplier when contract ends',
            type: 'mental',
            description:
              'Fixed tariff end dates trigger default rate increases. Set a calendar reminder 6 weeks before contract end. Use comparison sites.',
            burnoutRisk: 'high',
          },
          {
            title: 'Keep records of all contracts, tariff details, and switch dates',
            type: 'physical',
            description:
              'A simple spreadsheet: supplier, tariff, start date, end date, monthly cost. Enables informed switching decisions and dispute evidence.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage supplier complaints and escalation process',
            type: 'mental',
            description:
              'If a billing dispute is unresolved within 8 weeks, escalate to the Energy Ombudsman or equivalent. Document every interaction with dates and reference numbers.',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor bills for errors and unexpected charges',
            type: 'mental',
            description:
              'Read every bill, not just the total. Unexplained increases may indicate meter faults, billing errors, or tariff changes applied without adequate notice.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Register for Priority Services if anyone in household is eligible',
            type: 'physical',
            description:
              'Elderly, disabled, chronically ill, families with children under 5. Free registration ensures priority reconnection during outages and additional support.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Submit energy and water meter readings on schedule',
            type: 'physical',
            description:
              'Monthly or quarterly readings prevent estimated bills. Estimated bills accumulate into large correction charges that disrupt household budgets.',
            burnoutRisk: 'medium',
          },
        ],
      },
    ],
  },
  {
    id: 25,
    name: 'Environmental & Sustainability Management',
    icon: '♻️',
    tasks: [
      {
        id: 'tpl-25-0',
        name: 'Energy Efficiency Management',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Consider solar panels, heat pumps, or EV as household investment',
            type: 'mental',
            description:
              'Long-term financial and environmental benefit. Research payback periods, available grants, and compatibility with property. Complex but high-value decisions.',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain draught-proofing and insulation effectiveness',
            type: 'physical',
            description:
              'Door seals, window draught strips, loft insulation depth, cavity wall insulation condition. Heat loss wastes money and creates cold spots.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Monitor energy consumption via smart meter',
            type: 'mental',
            description:
              'Track daily and monthly usage. Identify spikes indicating appliance issues or behavioural changes.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Optimise heating schedule for occupancy patterns',
            type: 'mental',
            description:
              'Heating empty rooms wastes money and energy. Smart thermostat or manual scheduling aligned to actual household presence.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Research and apply for government energy efficiency grants',
            type: 'mental',
            description:
              'ECO scheme, Great British Insulation Scheme, boiler upgrade grants. Eligibility changes frequently. Check annually as schemes open and close.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Review energy tariff and switch provider if beneficial',
            type: 'mental',
            description:
              'Fixed vs. variable, dual fuel discounts, off-peak rates. Annual tariff review can save significant amounts.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Switch off standby appliances and phantom loads',
            type: 'physical',
            description:
              'TVs, game consoles, chargers left plugged in. Phantom loads add 5-10% to electricity bills.',
            burnoutRisk: 'low',
          },
        ],
      },
      {
        id: 'tpl-25-1',
        name: 'Household Recycling & Waste Reduction',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Compost food waste where facilities exist',
            type: 'physical',
            description:
              'Council food waste bin or home compost. Reduces general waste volume and environmental impact.',
            burnoutRisk: 'low',
          },
          {
            title: 'Dispose of hazardous waste correctly: batteries, paint, chemicals',
            type: 'physical',
            description:
              'Council recycling centres accept hazardous waste. Never in household bins. Check local council website for disposal points.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage nappy waste impact if using disposables',
            type: 'mental',
            description:
              'Consider biodegradable nappies, nappy collection services, or transition to reusables. Disposable nappies are a significant household waste contributor.',
            burnoutRisk: 'low',
          },
          {
            title: 'Manage textile and electronic waste disposal responsibly',
            type: 'physical',
            description:
              'Charity shops for wearable clothes, textile banks for worn items, council collection for electronics. Not in general waste.',
            burnoutRisk: 'low',
          },
          {
            title: 'Reduce single-use plastic in household purchasing',
            type: 'mental',
            description:
              'Reusable bags, refill stations, loose fruit and vegetables, avoiding over-packaged products. Requires conscious purchasing decisions.',
            burnoutRisk: 'low',
          },
          {
            title: 'Sort recycling correctly according to local authority rules',
            type: 'physical',
            description:
              'Contaminated recycling is sent to landfill. Know exactly what goes in each bin. Rules vary by council and change periodically.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-25-2',
        name: 'Sustainable Purchasing Decisions',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Choose reusable alternatives for common disposables',
            type: 'physical',
            description:
              'Beeswax wraps, reusable water bottles, cloth napkins, rechargeable batteries. Initial investment saves money and waste long-term.',
            burnoutRisk: 'low',
          },
          {
            title: 'Prioritise quality and repairability over disposable purchases',
            type: 'mental',
            description:
              'Buy once, buy well: furniture, clothing, tools. Cheap replacements cost more over time and generate waste.',
            burnoutRisk: 'medium',
          },
          {
            title: "Sell or donate outgrown children's items promptly",
            type: 'physical',
            description:
              "Don't store outgrown items indefinitely. List for sale within a month of outgrowing or donate. Storage space has value.",
            burnoutRisk: 'low',
          },
          {
            title: 'Support local businesses and reduce delivery carbon footprint',
            type: 'mental',
            description:
              'Local shops, farmers markets, click-and-collect vs. individual home delivery. Balance convenience with environmental impact.',
            burnoutRisk: 'low',
          },
          {
            title: "Use second-hand marketplaces for children's items",
            type: 'physical',
            description:
              "Facebook Marketplace, NCT sales, charity shops for toys, clothes, equipment. Children's items often barely used before outgrown.",
            burnoutRisk: 'low',
          },
        ],
      },
      {
        id: 'tpl-25-3',
        name: 'Water Conservation',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Fix dripping taps and running toilets promptly',
            type: 'physical',
            description:
              'A dripping tap wastes thousands of litres annually. Identify and repair immediately - usually a washer replacement.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Install and maintain water-saving devices',
            type: 'physical',
            description:
              'Dual flush conversion, low-flow shower heads, tap aerators. Simple installations with measurable impact on water bills.',
            burnoutRisk: 'low',
          },
          {
            title: 'Monitor water meter for unusual consumption indicating leaks',
            type: 'mental',
            description:
              'Check meter before and after a 2-hour no-use period. Any movement indicates a leak requiring investigation.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Submit meter readings regularly to avoid estimated bills',
            type: 'physical',
            description:
              'Monthly readings prevent large bill adjustments. Estimated bills are consistently inaccurate.',
            burnoutRisk: 'low',
          },
          {
            title: 'Use rainwater collection for garden watering',
            type: 'physical',
            description:
              'Water butts on downpipes. Reduces mains water usage for garden, car washing, and outdoor cleaning.',
            burnoutRisk: 'low',
          },
        ],
      },
    ],
  },
  {
    id: 26,
    name: 'Moving & Relocation Management',
    icon: '📦',
    tasks: [
      {
        id: 'tpl-26-0',
        name: 'Moving Day Logistics',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Arrange childcare and pet care for moving day',
            type: 'mental',
            description:
              'Children and pets should not be present during loading and unloading. Arrange trusted care for the full day.',
            burnoutRisk: 'high',
          },
          {
            title: 'Complete utility meter readings at both properties',
            type: 'physical',
            description:
              'Photograph meters at departure and arrival. Incorrect readings cause billing disputes that take months to resolve.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Conduct final check of old property: every room, cupboard, loft, garden',
            type: 'physical',
            description:
              'Items left behind are rarely retrievable. Systematic room-by-room check before handing over keys.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Pack essentials box for first night in new home',
            type: 'physical',
            description:
              "Kettle, toilet paper, phone chargers, medications, children's bedding and comfort items, basic tools, cleaning supplies. Accessible last.",
            burnoutRisk: 'high',
          },
          {
            title: 'Supervise loading priorities and room labelling',
            type: 'physical',
            description:
              'Label every box with room and contents. Priority items (beds, kitchen essentials) loaded last so they come off first.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-26-1',
        name: 'Post-Move Setup & Registration',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Childproof new home before children explore unsupervised',
            type: 'physical',
            description:
              'New home has unknown hazards: unfamiliar stairs, different window types, garden features. Audit and secure before first unsupervised moment.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Establish new household routines within the first week',
            type: 'mental',
            description:
              'Children need routine stability after disruption. Re-establish bedtime, mealtime, and morning routines as quickly as possible.',
            burnoutRisk: 'high',
          },
          {
            title: 'Introduce yourselves to immediate neighbours',
            type: 'mental',
            description:
              'First impressions set the tone. A brief introduction establishes goodwill and opens communication channels for future issues.',
            burnoutRisk: 'low',
          },
          {
            title: 'Register with new GP, dentist, and optician immediately',
            type: 'physical',
            description:
              'NHS GP registration can take 2-4 weeks. Register on arrival, not when someone gets ill.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Set up utilities, broadband, and council tax at new address',
            type: 'physical',
            description:
              'Pre-order broadband: installation takes 2-3 weeks. Register for council tax immediately to avoid penalty.',
            burnoutRisk: 'high',
          },
          {
            title: 'Update address on all accounts, subscriptions, and official documents',
            type: 'physical',
            description:
              'DVLA, bank, insurance, electoral roll, HMRC, employer, school, subscriptions, deliveries. Use a master checklist.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-26-2',
        name: 'Pre-Move Planning',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Begin school application process for new area immediately',
            type: 'physical',
            description:
              'In-year school applications can take weeks. Apply before moving to minimise time without a school place.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Create master timeline of all move-related deadlines',
            type: 'mental',
            description:
              'Notice period, exchange date, completion date, mortgage offer expiry, school application deadlines. One missed deadline can collapse the chain.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Declutter systematically room by room before packing',
            type: 'physical',
            description:
              'Moving everything including unused items costs money and effort. Sort ruthlessly: keep, sell, donate, bin.',
            burnoutRisk: 'high',
          },
          {
            title: 'Obtain and compare removal company quotes',
            type: 'physical',
            description:
              'Three quotes minimum. Check insurance cover, packing services, storage options. Cheapest quote may not include adequate protection.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Prepare children emotionally for the move',
            type: 'mental',
            description:
              'Visit new area, read books about moving, maintain connections with current friends. Acknowledge their feelings about leaving.',
            burnoutRisk: 'high',
          },
          {
            title: 'Research neighbourhoods: schools, transport, amenities, safety',
            type: 'mental',
            description:
              'Catchment areas, Ofsted reports, commute times, GP availability, crime statistics. Every factor affects family quality of life.',
            burnoutRisk: 'critical',
          },
        ],
      },
    ],
  },
  {
    id: 27,
    name: 'Pregnancy, Newborn & Postnatal',
    icon: '🤰',
    tasks: [
      {
        id: 'tpl-27-0',
        name: 'Maternity & Paternity Leave Management',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Budget for reduced income during leave period',
            type: 'mental',
            description:
              'Statutory pay is significantly below full salary. Model household finances for the full leave period and adjust spending in advance.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage emotional transition of returning to work',
            type: 'mental',
            description:
              "Guilt, separation anxiety, identity shift. These feelings are normal and valid. Seek peer support from parents who've navigated the same transition.",
            burnoutRisk: 'high',
          },
          {
            title: 'Negotiate flexible return-to-work arrangements with employer',
            type: 'mental',
            description:
              'Phased return, reduced hours, hybrid working. Statutory right to request flexible working. Submit request with clear proposal.',
            burnoutRisk: 'high',
          },
          {
            title: 'Plan return-to-work timeline and childcare arrangements',
            type: 'mental',
            description:
              'Nursery waiting lists can be 6-12 months. Register during pregnancy. Explore childminder, nanny share, and family options.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Understand and claim full statutory maternity and paternity leave entitlements',
            type: 'mental',
            description:
              'MAT B1 form from midwife, employer notification deadlines (15 weeks before due), shared parental leave options. Know your rights.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-27-1',
        name: 'Nursery & Equipment Preparation',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Install car seat correctly before due date',
            type: 'physical',
            description:
              'Hospital will not discharge without a car seat. Install and check fitting 4 weeks before due date. Many fire stations offer free checks.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Pack hospital bag 4 weeks before due date',
            type: 'physical',
            description:
              'Mother: nightwear, snacks, charger, notes, going-home clothes. Baby: sleepsuits, hat, nappies, car seat outfit. Partner: snacks, change of clothes.',
            burnoutRisk: 'high',
          },
          {
            title: 'Research and purchase essential newborn equipment',
            type: 'physical',
            description:
              'Moses basket or cot, car seat (Group 0), pram, changing mat, monitor. Research safety ratings, not just aesthetics.',
            burnoutRisk: 'high',
          },
          {
            title: 'Set up safe sleeping environment following current guidelines',
            type: 'physical',
            description:
              'Firm flat mattress, feet-to-foot position, clear cot, room temperature 16-20°C. Review Lullaby Trust guidance.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Stock household supplies for first 2 weeks postpartum',
            type: 'physical',
            description:
              'Nappies, wipes, breast pads, maternity pads, pain relief, easy meals in freezer. You will not shop for 2 weeks post-birth.',
            burnoutRisk: 'high',
          },
          {
            title: 'Wash and prepare all newborn clothing and bedding',
            type: 'physical',
            description:
              'Wash in non-bio detergent before first use. Organise by size: newborn, 0-3 months, 3-6 months. Have each size accessible.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-27-2',
        name: 'Postnatal Recovery & Adjustment',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Apply for child benefit and update tax credits',
            type: 'physical',
            description:
              'Apply immediately after birth registration. Backdated only 3 months. Missing the window loses money permanently.',
            burnoutRisk: 'high',
          },
          {
            title: 'Attend postnatal health visitor checks for baby',
            type: 'physical',
            description:
              'Day 1, day 5, day 10-14, 6-8 weeks. Weight monitoring, jaundice check, feeding assessment, heel prick test. Do not skip any.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Establish feeding routine: breast, bottle, or combination',
            type: 'physical',
            description:
              'Breastfeeding support: lactation consultant, La Leche League, health visitor. Formula preparation: correct measurement, sterilisation, temperature.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Manage visitor expectations and protect recovery time',
            type: 'mental',
            description:
              'Everyone wants to visit. Set boundaries: visiting hours, maximum duration, expectation that visitors help (bring food, hold baby while you shower).',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor for postnatal depression and anxiety symptoms',
            type: 'mental',
            description:
              'Persistent low mood beyond 2 weeks, intrusive thoughts, inability to bond, severe anxiety. Contact GP or health visitor immediately.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Prioritise physical recovery: rest, nutrition, hydration',
            type: 'physical',
            description:
              'Birth recovery takes 6-12 weeks minimum. Overactivity delays healing. Accept help. Delegate household tasks.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Rebalance household responsibilities during the newborn period',
            type: 'mental',
            description:
              'The non-birthing parent must absorb significantly more household load during recovery. This is not optional, it is medically necessary.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Register birth within 42 days',
            type: 'physical',
            description:
              'Legal requirement. Book registry office appointment. Both parents attend if married. Obtain birth certificate.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-27-3',
        name: 'Pregnancy Health & Appointments',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Attend all scheduled midwife and scan appointments',
            type: 'physical',
            description:
              'Dating scan, anomaly scan, routine appointments. Each has a specific gestational window. Missed appointments cannot always be rescheduled.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Attend antenatal classes or online equivalent',
            type: 'physical',
            description:
              'Breathing techniques, birth process education, newborn care basics, breastfeeding preparation. Knowledge reduces fear.',
            burnoutRisk: 'high',
          },
          {
            title: "Manage existing children's care around pregnancy fatigue and appointments",
            type: 'mental',
            description:
              'Pregnancy exhaustion is real. Childcare for existing children during appointments and rest periods requires advance planning.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage pregnancy nutrition, supplements, and dietary restrictions',
            type: 'mental',
            description:
              'Folic acid, vitamin D, iron monitoring. Avoid: raw fish, soft cheese, pâté, excess caffeine. Nutritional needs change by trimester.',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor and report warning signs promptly',
            type: 'mental',
            description:
              'Reduced fetal movement, bleeding, severe headache, visual changes, persistent vomiting. Know when to call triage immediately.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Research and write birth preferences document',
            type: 'mental',
            description:
              'Pain relief options, birth positions, skin-to-skin, cord clamping, feeding intentions. Informed preferences reduce anxiety.',
            burnoutRisk: 'high',
          },
        ],
      },
    ],
  },
  {
    id: 28,
    name: 'Travel & Holiday Management',
    icon: '✈️',
    tasks: [
      {
        id: 'tpl-28-0',
        name: 'Day Trip & Staycation Planning',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Book local staycation accommodation for school holiday breaks',
            type: 'physical',
            description:
              'Airbnb, holiday cottages, camping within driving distance. A 2-night staycation breaks up long school holidays without the cost and stress of overseas travel.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Check opening hours, booking requirements, and costs before departure',
            type: 'mental',
            description:
              'Many attractions now require pre-booking. Arriving without a booking wastes the journey and disappoints children.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage energy levels and nap logistics on day trips',
            type: 'mental',
            description:
              'Plan the most stimulating activities for the morning, wind down after lunch. Know when the tiredness tipping point hits and leave before meltdown.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Pack a standard day trip bag kept ready to go',
            type: 'physical',
            description:
              'Snacks, water, wipes, first aid, sun cream, rain jackets, change of clothes. A pre-packed bag reduces departure preparation to 10 minutes.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Plan meals and snacks to avoid expensive venue food',
            type: 'physical',
            description:
              'Pack picnic or identify affordable food stops. Attraction catering is expensive and often nutritionally poor. Planning saves money and tantrums.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Research local family-friendly destinations and maintain an ideas list',
            type: 'mental',
            description:
              "National Trust properties, farms, beaches, museums, adventure parks within 1-2 hours. Build a running list so weekend planning doesn't start from zero.",
            burnoutRisk: 'low',
          },
        ],
      },
      {
        id: 'tpl-28-1',
        name: 'During-Holiday Management',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Maintain basic routines for children despite holiday flexibility',
            type: 'mental',
            description:
              'Mealtimes and bedtimes within 1 hour of normal. Complete routine abandonment creates re-entry chaos on return.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage holiday budget and track spending daily',
            type: 'mental',
            description:
              'Holiday overspending creates post-holiday financial stress. Set daily budget and track: dining, activities, souvenirs, transport.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Manage sun exposure, hydration, and food safety throughout',
            type: 'physical',
            description:
              'Reapply sunscreen every 2 hours, ensure water intake in heat, assess food hygiene at restaurants. Children cannot self-regulate these.',
            burnoutRisk: 'high',
          },
          {
            title: 'Supervise water safety at pools, beaches, and water parks',
            type: 'physical',
            description:
              'Direct line-of-sight supervision at all times near water. Drowning is silent and fast. No phone use during water supervision.',
            burnoutRisk: 'critical',
          },
        ],
      },
      {
        id: 'tpl-28-2',
        name: 'Holiday Research & Booking',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Book flights, accommodation, and transfers within budget',
            type: 'physical',
            description:
              "Price comparison, flexible dates, seat selection for families, luggage allowance for children's equipment. Book early for best prices.",
            burnoutRisk: 'high',
          },
          {
            title: 'Compare accommodation options: hotel vs. villa vs. apartment',
            type: 'mental',
            description:
              "Self-catering reduces food costs and allows nap schedules. Hotels provide convenience. Assess based on children's ages and needs.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Purchase or verify travel insurance covers all family members',
            type: 'mental',
            description:
              'Pre-existing conditions declared, winter sports add-on if needed, adequate medical cover for destination. Read the policy, not just the price.',
            burnoutRisk: 'high',
          },
          {
            title: 'Research destination health requirements: vaccines, medication, water safety',
            type: 'mental',
            description:
              "Antimalarials, traveller's diarrhoea preparation, sun intensity, local food safety. Preparation prevents holiday illness.",
            burnoutRisk: 'high',
          },
          {
            title: "Research family-friendly destinations matching children's ages",
            type: 'mental',
            description:
              'Toddler-friendly is different from teenager-friendly. Flight duration, climate, health risks, food options all vary by age group.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-28-3',
        name: 'Post-Holiday Recovery',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Process holiday photos and share key memories',
            type: 'physical',
            description:
              'Select best photos, back up to cloud, share with family. Do this within a week while memories are fresh.',
            burnoutRisk: 'low',
          },
          {
            title: 'Re-establish school and work routines immediately',
            type: 'mental',
            description:
              'Jet lag, late nights, relaxed rules - all need correcting in the first 2-3 days. Early bedtimes, consistent wake times, normal meals.',
            burnoutRisk: 'high',
          },
          {
            title: 'Review travel insurance for any claims needed',
            type: 'mental',
            description:
              "Lost luggage, medical treatment, cancellations - file claims within the policy's specified timeframe. Keep all receipts during travel.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Unpack, wash, and reset household within 24 hours',
            type: 'physical',
            description:
              'Delayed unpacking extends holiday chaos into the workweek. Prioritise laundry, food shopping, and routine restoration.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-28-4',
        name: 'Pre-Departure Preparation',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Arrange home security during absence: mail, lights, plants',
            type: 'physical',
            description:
              'Mail holding or trusted neighbour collection, light timers, heating minimum, plant watering. Unoccupied house signals invite break-ins.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Arrange pet care for duration of absence',
            type: 'physical',
            description:
              'Kennels, pet sitter, or trusted friend. Provide detailed feeding, medication, and exercise instructions. Book months ahead for peak periods.',
            burnoutRisk: 'high',
          },
          {
            title: 'Confirm all bookings 48 hours before departure',
            type: 'physical',
            description:
              'Flights, transfers, accommodation, car hire, activities. One unconfirmed booking can unravel the entire trip.',
            burnoutRisk: 'high',
          },
          {
            title: 'Create comprehensive packing list by family member',
            type: 'mental',
            description:
              'Master packing list template reused each trip. Customise by destination: beach vs. city vs. adventure. Include medication and documents.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Prepare medication kit for travel: prescription and over-the-counter',
            type: 'physical',
            description:
              'All regular medications plus: Calpol, antihistamine, plasters, sun cream, insect repellent, rehydration sachets, thermometer.',
            burnoutRisk: 'high',
          },
          {
            title: 'Prepare travel entertainment and snacks for children',
            type: 'physical',
            description:
              'New small toys, downloaded content, activity books, preferred snacks. Novelty keeps children engaged longer than familiar items.',
            burnoutRisk: 'medium',
          },
        ],
      },
    ],
  },
  {
    id: 29,
    name: 'Renovation & Major Home Works',
    icon: '🏠',
    tasks: [
      {
        id: 'tpl-29-0',
        name: 'Budget & Financial Management (Renovation)',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Arrange financing: savings, remortgage, or home improvement loan',
            type: 'physical',
            description:
              'Compare interest rates and terms. Remortgage is typically cheapest but takes 4-8 weeks. Arrange finance before committing to contractors.',
            burnoutRisk: 'high',
          },
          {
            title: 'Create detailed budget with 15-20% contingency',
            type: 'mental',
            description:
              'Every renovation goes over budget. A 15% contingency is minimum, 20% for older properties. Without contingency, you run out of money before completion.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Obtain building regulations completion certificate',
            type: 'physical',
            description:
              'Required for structural, electrical, gas, and drainage work. Without the certificate, the work is technically illegal and will cause problems when selling.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Research and compare material costs independently',
            type: 'mental',
            description:
              "Don't rely on contractor to source everything. Research tiles, fixtures, appliances yourself. Contractor markup on materials can be 30-50%.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Track all expenditure against budget weekly',
            type: 'physical',
            description:
              "Spreadsheet tracking every invoice, receipt, and payment. Categorise by trade, material, and contingency usage. If you don't track, you can't control.",
            burnoutRisk: 'high',
          },
          {
            title: 'Update home insurance to cover increased property value',
            type: 'mental',
            description:
              'Renovations increase rebuild cost. Notify insurer during and after works. Check cover includes contractor liability during the build phase.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-29-1',
        name: 'Contractor Selection & Management',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Agree and sign detailed written contract before work starts',
            type: 'physical',
            description:
              'Scope of work, payment schedule tied to milestones, start date, completion date, penalty for delay, dispute resolution. Verbal agreements are worthless.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Conduct regular quality inspections during the build',
            type: 'physical',
            description:
              "Don't wait until completion to inspect. Check work at each stage: foundations, first fix, second fix, finishing. Problems hidden behind plasterboard are expensive to fix.",
            burnoutRisk: 'high',
          },
          {
            title: 'Establish payment schedule linked to completion milestones',
            type: 'mental',
            description:
              'Never pay more than 10-15% deposit. Stage payments against verified completed work. Final 10% retained until snagging is complete. This is your leverage.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Maintain daily or weekly communication with contractor',
            type: 'mental',
            description:
              'Site visit or call at agreed frequency. Document decisions, changes, and concerns in writing - email trail, not just conversation.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage scope creep and variation requests formally',
            type: 'mental',
            description:
              'Every change to the agreed scope must be documented with cost implication BEFORE the work is done. Unapproved changes are the primary source of budget overruns.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Obtain minimum 3 detailed written quotes with itemised costs',
            type: 'physical',
            description:
              'Like-for-like comparison requires identical scope in each quote. Vague quotes always grow. Insist on material specifications, labour costs, and timeline separately.',
            burnoutRisk: 'high',
          },
          {
            title: 'Verify contractor credentials, insurance, and references',
            type: 'mental',
            description:
              'Public liability insurance, professional indemnity, trade body membership (Federation of Master Builders, NICEIC, Gas Safe). Call 2-3 previous clients.',
            burnoutRisk: 'critical',
          },
        ],
      },
      {
        id: 'tpl-29-2',
        name: 'Living Through Renovation',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Maintain access to essential facilities: toilet, running water, heating',
            type: 'physical',
            description:
              "Contractor must maintain minimum one working toilet and water supply at all times. If heating is off, temporary heaters for children's bedrooms.",
            burnoutRisk: 'critical',
          },
          {
            title: 'Manage dust, noise, and disruption impact on sleep and routine',
            type: 'mental',
            description:
              'Construction starts at 8am. Dust infiltrates every room. Noise prevents naps. Plan temporary relocation if work is extensive and children are young.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage relationship stress caused by renovation decisions and disruption',
            type: 'mental',
            description:
              'Design disagreements, budget anxiety, and months of disruption strain partnerships. Schedule regular check-ins about feelings, not just tile choices.',
            burnoutRisk: 'high',
          },
          {
            title: 'Protect children from construction hazards daily',
            type: 'physical',
            description:
              'Dust, sharp materials, open wiring, unstable structures, chemical fumes. Physical barriers, locked site access, and constant vigilance during working hours.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Protect furniture, belongings, and flooring from damage',
            type: 'physical',
            description:
              "Dust sheets, furniture covers, temporary floor protection. Contractor liability insurance doesn't cover everything. Prevent damage rather than claiming.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Set up temporary kitchen if main kitchen is affected',
            type: 'physical',
            description:
              "Microwave, kettle, toaster, mini fridge in another room. Plan meals that don't require a full kitchen. Budget for increased takeaway spending.",
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-29-3',
        name: 'Project Scoping & Design',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Assess whether planning permission or building regulations approval is needed',
            type: 'mental',
            description:
              'Permitted development rights, conservation area restrictions, listed building constraints, party wall agreements. Getting this wrong means demolishing completed work.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Commission architectural drawings or plans if needed',
            type: 'physical',
            description:
              'Structural changes, extensions, loft conversions require professional drawings. Budget 4-8 weeks for design iteration before any building work begins.',
            burnoutRisk: 'high',
          },
          {
            title: 'Consider impact on family daily life during works',
            type: 'mental',
            description:
              'Kitchen renovation means no cooking for weeks. Bathroom renovation means sharing one bathroom. Plan temporary solutions before work begins.',
            burnoutRisk: 'high',
          },
          {
            title: 'Define project scope with clear written requirements',
            type: 'mental',
            description:
              'Room function, aesthetic preferences, storage needs, accessibility requirements, future-proofing for children growing up. Ambiguity creates cost overruns and disappointment.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Design with child safety integrated from the start',
            type: 'mental',
            description:
              'Socket placement, window locks, stair design, material durability, non-toxic finishes. Retrofitting child safety is harder and more expensive than designing it in.',
            burnoutRisk: 'high',
          },
          {
            title: 'Research and compile design inspiration and references',
            type: 'mental',
            description:
              'Pinterest boards, magazine clippings, showroom visits. Communicate vision to contractors visually, not verbally - verbal descriptions are interpreted differently by everyone.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Submit planning application with sufficient lead time',
            type: 'physical',
            description:
              'Standard applications take 8-13 weeks for decision. Pre-application advice from the council can prevent costly refusals. Budget for potential redesign.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-29-4',
        name: 'Snagging & Completion',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Conduct systematic snagging inspection room by room',
            type: 'physical',
            description:
              'Go through every room with a notepad: paint finish, sealant gaps, socket alignment, door operation, tile grouting, scratches. Natural daylight reveals more than artificial.',
            burnoutRisk: 'high',
          },
          {
            title: 'Deep clean entire property post-construction',
            type: 'physical',
            description:
              "Construction dust is fine and pervasive. Professional post-build clean recommended. Don't move belongings back until dust is fully cleared - respiratory risk for children.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Document snags with photos and written list for contractor',
            type: 'physical',
            description:
              'Numbered list with photos. Set a deadline for completion. Retain final payment until all snags are resolved.',
            burnoutRisk: 'high',
          },
          {
            title: 'File all documentation for future property sale',
            type: 'physical',
            description:
              'Planning permissions, building regulations, party wall agreements, electrical certificates. Missing documentation reduces property value and delays sales.',
            burnoutRisk: 'high',
          },
          {
            title: 'Obtain all warranties, certificates, and guarantees',
            type: 'physical',
            description:
              'Electrical certificate, gas safe certificate, building regs sign-off, product warranties, contractor guarantee. File together for future reference and sale.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Review the project: lessons learned for future works',
            type: 'mental',
            description:
              'What went well, what failed, contractor performance, budget accuracy, timeline accuracy. Document for reference if you ever renovate again.',
            burnoutRisk: 'low',
          },
        ],
      },
    ],
  },
  {
    id: 30,
    name: 'Property Buying & Selling',
    icon: '🏡',
    tasks: [
      {
        id: 'tpl-30-0',
        name: 'Buying - Offer, Legal & Mortgage',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Commission survey: choose appropriate level for property age',
            type: 'physical',
            description:
              'Homebuyer report for post-1930s, full building survey for older properties. Skipping survey to save money risks catastrophic undiscovered defects.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Complete mortgage application with full documentation',
            type: 'physical',
            description:
              'Payslips, bank statements, ID, proof of deposit, employer reference. Missing documents delay the entire process. Prepare a complete file in advance.',
            burnoutRisk: 'high',
          },
          {
            title: 'Instruct solicitor immediately upon offer acceptance',
            type: 'physical',
            description:
              'Conveyancing takes 8-16 weeks. Early instruction prevents delays. Compare solicitor quotes but prioritise responsiveness over cheapest fee.',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor the chain status weekly and manage risks',
            type: 'mental',
            description:
              'Chain collapses are common. Maintain communication with agent and solicitor. Have a contingency plan if the chain breaks.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Research comparable sale prices before making an offer',
            type: 'mental',
            description:
              'Land Registry sold prices, Rightmove estimates, local agent knowledge. Overpaying has a 25-year mortgage cost. Data-informed negotiation saves thousands.',
            burnoutRisk: 'high',
          },
          {
            title: 'Review and respond to solicitor enquiries promptly',
            type: 'mental',
            description:
              "Solicitor raises enquiries with seller's solicitor. Your prompt responses keep the chain moving. Delays cascade through every linked transaction.",
            burnoutRisk: 'high',
          },
          {
            title: 'Understand and budget for all purchase costs beyond price',
            type: 'mental',
            description:
              'Stamp duty, solicitor fees, survey fee, mortgage arrangement fee, removal costs, immediate repairs, furnishing. Total additional costs can be 5-10% of purchase price.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-30-1',
        name: 'Buying - Search & Due Diligence',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Check planning applications for the area and neighbouring properties',
            type: 'mental',
            description:
              'A new development, phone mast, or road scheme can devastate property value and quality of life. Check the local council planning portal.',
            burnoutRisk: 'high',
          },
          {
            title: 'Define non-negotiable property requirements as a family',
            type: 'mental',
            description:
              'Number of bedrooms, garden, school catchment, commute time, budget ceiling. Agree before searching - moving goalposts waste months of viewing time.',
            burnoutRisk: 'high',
          },
          {
            title: 'Obtain mortgage agreement in principle before viewing',
            type: 'physical',
            description:
              'Sellers take offers seriously only from buyers with AIP. Compare fixed, variable, offset mortgages. Use a whole-of-market broker.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Research areas: schools, transport, crime, flooding, development plans',
            type: 'mental',
            description:
              'Ofsted reports, Environment Agency flood maps, local council planning portal, crime statistics, broadband availability. Each factor affects family quality of life.',
            burnoutRisk: 'high',
          },
          {
            title: 'View properties systematically and score against criteria',
            type: 'physical',
            description:
              'Take a checklist to every viewing: damp signs, boiler age, roof condition, window state, noise levels, storage, natural light. Photos and notes on every property.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Visit preferred area at different times of day and week',
            type: 'mental',
            description:
              'Quiet Sunday differs from rush-hour Monday. School run traffic, evening noise, parking availability, pub noise at weekends - visit before committing.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-30-2',
        name: 'Exchange, Completion & Handover',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Arrange buildings insurance from exchange date',
            type: 'physical',
            description:
              'You are legally responsible for the property from exchange. Insurance must be in place from that moment, not from completion.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Coordinate completion day logistics across the chain',
            type: 'mental',
            description:
              'Removal company, key handover, utility readings, mail redirection, children and pet care. Everything happens on one day.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage emotional impact of moving on children',
            type: 'mental',
            description:
              'Saying goodbye to friends, school, bedroom. Allow and acknowledge grief. Maintain contact with old friends. Give children agency in new room setup.',
            burnoutRisk: 'high',
          },
          {
            title: 'Set up Royal Mail redirection for minimum 6 months',
            type: 'physical',
            description:
              'Redirect all post from old address. Update address everywhere but expect to miss some - redirection catches the gaps.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Transfer deposit funds to solicitor account on time',
            type: 'physical',
            description:
              'Large bank transfers may require advance notice to your bank. Allow 2-3 business days. Last-minute transfer failures collapse chains.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Verify all contract details before exchange',
            type: 'mental',
            description:
              "Completion date, what's included, any special conditions. Exchange is legally binding - errors after exchange are extremely costly to resolve.",
            burnoutRisk: 'critical',
          },
        ],
      },
      {
        id: 'tpl-30-3',
        name: 'Selling - Preparation & Marketing',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Complete minor repairs and cosmetic improvements',
            type: 'physical',
            description:
              'Fix dripping taps, touch up paintwork, replace broken handles, clean grout, tidy garden. Small investment in presentation returns multiples at sale.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Declutter and depersonalise the property for viewings',
            type: 'physical',
            description:
              "Remove 30-50% of possessions, family photos, children's artwork. Buyers need to imagine their family in the space, not yours.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain EPC and prepare all legal documentation',
            type: 'physical',
            description:
              'Energy Performance Certificate, property information form, fixtures and fittings form, management pack for leasehold. Missing documents delay the sale.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage viewings around family life with children and pets',
            type: 'mental',
            description:
              'Keep the house viewing-ready daily - exhausting with children. Create a "viewing ready in 15 minutes" routine. Remove pets and pet evidence.',
            burnoutRisk: 'high',
          },
          {
            title: 'Prepare property for professional photography',
            type: 'physical',
            description:
              'Deep clean, fresh flowers, clear surfaces, all lights on, beds made, garden tidy. Photography day determines how many buyers see your property.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Select estate agent: compare fees, marketing, and track record',
            type: 'mental',
            description:
              "Sole vs. multi-agency, fixed fee vs. percentage, online vs. high street. Agent marketing quality varies enormously. Check their current listings' photo quality.",
            burnoutRisk: 'high',
          },
        ],
      },
    ],
  },
  {
    id: 31,
    name: "Children's Financial Education",
    icon: '💰',
    tasks: [
      {
        id: 'tpl-31-0',
        name: 'Debt, Credit & Financial Risk Awareness',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Discuss student loans and their long-term implications',
            type: 'mental',
            description:
              'Repayment thresholds, interest accrual, write-off period. Student loans are not like other debt but understanding the commitment before signing matters.',
            burnoutRisk: 'high',
          },
          {
            title: 'Explain Buy Now Pay Later risks and predatory lending',
            type: 'mental',
            description:
              'Klarna, Clearpay, Afterpay target young consumers aggressively. Explain how missed payments affect credit scores and create debt spirals.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Explain how debt and interest work using real examples',
            type: 'mental',
            description:
              'Show how a £500 purchase on credit at 20% APR costs £600+. Use real numbers. Abstract concepts become concrete when they see the maths.',
            burnoutRisk: 'high',
          },
          {
            title: 'Introduce the concept of credit scores and their life impact',
            type: 'mental',
            description:
              'Explain that financial behaviour from age 18 creates a credit history affecting future mortgages, phone contracts, and car finance.',
            burnoutRisk: 'high',
          },
          {
            title: 'Model financial transparency as a family where age-appropriate',
            type: 'mental',
            description:
              'Discuss household budget decisions openly. Children who grow up in financial silence repeat financial mistakes. Transparency teaches more than lectures.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Teach the difference between good debt and bad debt',
            type: 'mental',
            description:
              'Mortgage = asset-building. Credit card for daily spending = value-destroying. Nuanced understanding prevents blanket fear or reckless borrowing.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-31-1',
        name: 'Digital Money & First Banking',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: "Monitor children's transactions and discuss spending patterns",
            type: 'mental',
            description:
              'Weekly review of what they spent, what they saved. Non-judgemental discussion of choices. This builds financial self-awareness.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Prepare teenagers for first current account and debit card',
            type: 'physical',
            description:
              'Age 16+ full current account. Explain overdrafts, standing orders, direct debits, statements. Walk through the setup together.',
            burnoutRisk: 'high',
          },
          {
            title: "Set up age-appropriate children's banking app (age 8+)",
            type: 'physical',
            description:
              'GoHenry, RoosterMoney, Starling Kite, NatWest Rooster. Compare features, fees, and parental controls before choosing.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Teach online purchasing safety and scam awareness',
            type: 'mental',
            description:
              'Never share card details, recognise fake websites, understand in-app purchases, subscription traps. Digital financial safety is essential.',
            burnoutRisk: 'high',
          },
          {
            title: 'Transition from cash to digital payment understanding',
            type: 'mental',
            description:
              'Contactless payment makes money invisible. Actively show children the bank balance changing after each purchase. Make the abstract concrete.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-31-2',
        name: 'Pocket Money & Earning',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Establish age-appropriate pocket money system',
            type: 'mental',
            description:
              'Start from age 5-6. Fixed amount vs. earned through chores debate - decide the family approach and be consistent.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Offer additional earning opportunities beyond base pocket money',
            type: 'mental',
            description:
              'Extra chores, car washing, garden help - age 8+ can learn that effort generates additional income. Negotiate rates together.',
            burnoutRisk: 'low',
          },
          {
            title: 'Pay consistently on the same day every week',
            type: 'physical',
            description:
              'Reliability teaches children that income is predictable and budgetable. Forgetting to pay undermines the entire learning system.',
            burnoutRisk: 'low',
          },
          {
            title: 'Review and increase pocket money annually with age-appropriate explanation',
            type: 'mental',
            description:
              'Inflation concept, increased responsibility, reward for maturity. Explain why the amount changes - this is economics education.',
            burnoutRisk: 'low',
          },
          {
            title: 'Set clear rules: what pocket money covers and what parents still pay for',
            type: 'mental',
            description:
              'Sweets, toys, apps - define boundaries. Children learn budgeting only when their money has a real purpose and limit.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-31-3',
        name: 'Saving & Goal Setting',
        frequency: 'Monthly',
        suggestedRecurrence: 'monthly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Celebrate savings milestones and completed goals',
            type: 'mental',
            description:
              'When a child saves enough and buys their goal item, acknowledge the achievement. The pride of self-funded purchase is a lasting financial lesson.',
            burnoutRisk: 'low',
          },
          {
            title: 'Help children set and track savings goals',
            type: 'mental',
            description:
              'A specific toy, game, or experience they want. Calculate how many weeks of saving required. Visual progress chart builds patience and delayed gratification.',
            burnoutRisk: 'medium',
          },
          {
            title: "Match children's savings contributions as incentive",
            type: 'physical',
            description:
              'Parent matches 50p for every pound saved, for example. Teaches that saving is valued and accelerates goal achievement.',
            burnoutRisk: 'low',
          },
          {
            title: "Open children's savings account and explain how it works",
            type: 'physical',
            description:
              "Junior ISA or children's savings account. Visit the bank together. Show statements. Make saving visible and tangible.",
            burnoutRisk: 'medium',
          },
          {
            title: 'Teach the save-spend-give framework',
            type: 'mental',
            description:
              'Divide income into three jars or accounts: saving for goals, spending now, giving to others. Physical jars for younger children, digital for older.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-31-4',
        name: 'Spending Awareness & Budgeting',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Discuss wants vs. needs in everyday situations',
            type: 'mental',
            description:
              'When a child says "I need this toy" - gently distinguish need from want. Not as denial, but as a thinking framework they\'ll use for life.',
            burnoutRisk: 'low',
          },
          {
            title: 'Explain household costs in age-appropriate terms',
            type: 'mental',
            description:
              'Electricity, food, rent - children who understand that the house costs money develop earlier financial responsibility. Age 8+ can grasp basics.',
            burnoutRisk: 'low',
          },
          {
            title: 'Give children small budgets for specific events',
            type: 'physical',
            description:
              'Birthday gift shopping for a friend with a set budget. Holiday souvenir budget. Choosing within constraints teaches trade-offs.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Involve children in age-appropriate shopping decisions',
            type: 'mental',
            description:
              'Compare prices at the supermarket, discuss value vs. brand, explain why the family chooses certain products. Make financial thinking visible.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Teach older children about advertising and marketing influence',
            type: 'mental',
            description:
              'Why YouTube recommends products, influencer sponsorships, limited-time pressure tactics. Critical media literacy is financial education.',
            burnoutRisk: 'medium',
          },
        ],
      },
    ],
  },
  {
    id: 32,
    name: 'Teenager & Adolescent Management',
    icon: '🧑‍🎓',
    tasks: [
      {
        id: 'tpl-32-0',
        name: 'Academic & Future Planning (Teenagers)',
        frequency: 'Quarterly',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Manage exam stress and result-day emotional support',
            type: 'mental',
            description:
              'Realistic expectations, contingency plans for unexpected results, clearing process knowledge. Be present on results day regardless of outcome.',
            burnoutRisk: 'high',
          },
          {
            title: 'Navigate UCAS university applications process',
            type: 'mental',
            description:
              'Personal statement drafting, reference coordination, open day visits, accommodation applications, student finance. A 6-month administrative project.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Provide appropriate study environment and revision support',
            type: 'physical',
            description:
              'Quiet space, revision materials, timetable support, nutrition during exam periods. Reduce household demands on the studying teenager.',
            burnoutRisk: 'high',
          },
          {
            title: 'Research and support apprenticeship or vocational pathways',
            type: 'mental',
            description:
              'Not all teenagers suit university. Research apprenticeships, T-Levels, BTECs, gap years. Support the right path, not the expected one.',
            burnoutRisk: 'high',
          },
          {
            title: 'Support GCSE and A-Level subject choices with informed guidance',
            type: 'mental',
            description:
              'Research career pathways, university requirements, subject combinations. Attend options evenings. The choices made at 14 constrain options at 18.',
            burnoutRisk: 'high',
          },
          {
            title: 'Support first CV writing and job application process',
            type: 'physical',
            description:
              'Part-time job applications, interview preparation, appropriate workplace clothing. First employment teaches skills school cannot.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-32-1',
        name: 'Autonomy & Independence Negotiation',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Allow age-appropriate home-alone time with safety rules',
            type: 'mental',
            description:
              'Start with short periods, increase gradually. Rules: no friends without permission, emergency numbers posted, door locked, cooker off.',
            burnoutRisk: 'high',
          },
          {
            title: 'Gradually extend freedoms with matched responsibility',
            type: 'mental',
            description:
              'Later curfew earns with demonstrated trustworthiness. Each new freedom is a negotiation, not a gift - this teaches negotiation skills for adult life.',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain connection during the withdrawal-from-family phase',
            type: 'mental',
            description:
              'Teenagers naturally pull away. Keep communication channels open without forcing. Shared activities, car conversations, late-night kitchen talks.',
            burnoutRisk: 'high',
          },
          {
            title: 'Navigate the shift from authority to advisory role',
            type: 'mental',
            description:
              'Teenagers need a consultant, not a commander. The parenting style must evolve or the relationship breaks under the weight of control battles.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Set boundaries around household contribution and respect',
            type: 'mental',
            description:
              'Teenagers still live in a shared home. Cooking one meal per week, own laundry, room tidying, respectful communication - non-negotiable regardless of mood.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Support driving licence process and early driving supervision',
            type: 'physical',
            description:
              'Provisional licence application at 15 years 11 months, theory test preparation, instructor selection, supervised practice, insurance cost research.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-32-2',
        name: 'Puberty & Physical Development Support',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Address questions about sex, consent, and relationships honestly',
            type: 'mental',
            description:
              "Age-appropriate, factual, values-aligned conversations. If parents don't fill this space, the internet and peers will. Ongoing over years, not a single lecture.",
            burnoutRisk: 'critical',
          },
          {
            title: 'Initiate age-appropriate puberty conversations before physical changes begin',
            type: 'mental',
            description:
              'Start at age 8-9 before the first signs. Waiting until puberty is underway means the child has already been confused or misinformed by peers. Ongoing dialogue, not one talk.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Manage period preparation and support for menstruating children',
            type: 'mental',
            description:
              'First period kit (pads, spare underwear, pain relief) for school bag. Track cycles initially. Normalise conversation at home.',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor emotional impact of puberty-related body changes',
            type: 'mental',
            description:
              'Body image concerns, comparison with peers, early or late development anxiety. Listen without dismissing. Professional support if distress is persistent.',
            burnoutRisk: 'high',
          },
          {
            title: 'Provide puberty supplies proactively and privately',
            type: 'physical',
            description:
              'Deodorant, sanitary products, skin care, razor - have them available before the child needs to ask. Reduce embarrassment by normalising.',
            burnoutRisk: 'high',
          },
          {
            title: 'Teach hygiene routines appropriate to puberty stage',
            type: 'physical',
            description:
              "Daily showering, deodorant use, hair washing frequency, skin care routine. Teenagers need explicit guidance, not assumptions that they'll figure it out.",
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-32-3',
        name: 'Risk Management & Safety (Teenagers)',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Address online gambling, gaming addiction, and spending risks',
            type: 'mental',
            description:
              'Loot boxes, in-game purchases, sports betting marketing targeting teenagers. Monitor payment methods and discuss addictive design.',
            burnoutRisk: 'high',
          },
          {
            title: 'Create a no-questions-asked safe pickup agreement',
            type: 'mental',
            description:
              'If the teenager ever feels unsafe - party, date, peer situation - they can call for a pickup with no interrogation in the moment. Discuss later.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Educate about alcohol and drug risks without creating forbidden-fruit appeal',
            type: 'mental',
            description:
              'Evidence-based conversation about effects, risks, legality, peer pressure. Open dialogue reduces risk more than prohibition alone.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Establish clear rules about going out: where, who, when home',
            type: 'mental',
            description:
              'Location sharing, expected return time, check-in protocol, safe transport plan. Rules reduce risk while gradually increasing freedom.',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor social media and online relationships age-appropriately',
            type: 'mental',
            description:
              'Shift from parental controls to coached self-regulation. Discuss grooming, catfishing, sexting consequences, digital permanence.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Recognise signs of mental health deterioration specific to adolescence',
            type: 'mental',
            description:
              'Self-harm, eating disorders, social withdrawal, academic decline, substance use, sleep reversal. Know the warning signs and act early.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Teach personal safety strategies for independent outings',
            type: 'mental',
            description:
              'Staying with groups, phone charged, emergency money, trusted adult to call, never accepting drinks from strangers. Practise saying no.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-32-4',
        name: 'Teenager Social & Relationship Management',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Address social exclusion, peer pressure, and identity struggles',
            type: 'mental',
            description:
              'Friendship group changes, bullying, identity exploration. Adolescence is socially brutal. Be the safe space they can return to.',
            burnoutRisk: 'high',
          },
          {
            title: "Know your teenager's friends and their parents",
            type: 'mental',
            description:
              'Open your home, be friendly but not intrusive. Knowing the friend group is your best risk-assessment tool. Closed-door isolation is a warning sign.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage the social schedule of an active teenager',
            type: 'mental',
            description:
              'Parties, sleepovers, concerts, shopping trips, revision sessions. The logistics shift from parent-arranged to teenager-demanded, often at short notice.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Support LGBTQ+ identity exploration if it arises',
            type: 'mental',
            description:
              'Respond with love and acceptance. Educate yourself. Connect with support organisations (Stonewall, Mermaids). Your reaction defines the relationship going forward.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Support first romantic relationships with openness not panic',
            type: 'mental',
            description:
              'Listen without judgement, discuss healthy relationship characteristics, consent, boundaries. If you react with alarm, they stop telling you.',
            burnoutRisk: 'high',
          },
        ],
      },
    ],
  },
  {
    id: 33,
    name: "Children's Independence Progression",
    icon: '🎯',
    tasks: [
      {
        id: 'tpl-33-0',
        name: 'Decision-Making & Responsibility Building',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Allow natural consequences when safety is not at risk',
            type: 'mental',
            description:
              "Forget PE kit? They miss PE. Don't do homework? They face the teacher. Natural consequences teach more than parental rescue.",
            burnoutRisk: 'high',
          },
          {
            title: 'Give children ownership of pet care, plant care, or room management',
            type: 'physical',
            description:
              'Caring for something living teaches responsibility. Start with a plant (age 5), progress to fish, then larger pets with supervision.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Involve children in household planning discussions age-appropriately',
            type: 'mental',
            description:
              'Weekend plans, holiday destination input, meal planning contributions. Being heard in family decisions builds agency and reduces resistance.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Offer age-appropriate choices to build decision-making skills',
            type: 'mental',
            description:
              'What to wear, which activity, what to eat within options. Start with 2 choices for young children, expand options with age.',
            burnoutRisk: 'low',
          },
          {
            title: 'Resist the urge to intervene when children struggle productively',
            type: 'mental',
            description:
              'Struggling is learning. Swooping in to fix removes the growth opportunity. Tolerate their frustration. Offer support only when genuinely stuck.',
            burnoutRisk: 'high',
          },
          {
            title: 'Teach time management using visual timers and schedules',
            type: 'physical',
            description:
              'Morning routine visual checklist, homework timer, getting-ready countdown. Externalise time management before expecting internalised time awareness.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-33-1',
        name: 'Life Skills Teaching Programme',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Create age-appropriate life skills checklist and track progress',
            type: 'mental',
            description:
              'By age 5: dress themselves. By 8: make a simple meal. By 10: do own laundry. By 12: navigate public transport alone. Plan the progression deliberately.',
            burnoutRisk: 'high',
          },
          {
            title: 'Teach basic first aid and emergency response',
            type: 'mental',
            description:
              'How to call 999, what to say, how to apply a plaster, when to get an adult. By age 10, basic first aid should be understood.',
            burnoutRisk: 'high',
          },
          {
            title: 'Teach cleaning and tidying skills with clear standards',
            type: 'physical',
            description:
              'Define what "tidy room" actually means at each age. Demonstrate, then supervise, then inspect, then trust. Each stage takes weeks not days.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Teach cooking progressively from age 5',
            type: 'physical',
            description:
              'Age 5: spreading, stirring. Age 7: simple meals (toast, pasta). Age 10: follow a recipe independently. Age 12: plan and cook a family meal. Invest time now, save time forever.',
            burnoutRisk: 'high',
          },
          {
            title: 'Teach laundry skills from age 6',
            type: 'physical',
            description:
              'Age 6: sort colours. Age 8: load machine and select cycle. Age 10: full laundry cycle including folding. Accept imperfection during learning.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Teach personal hygiene self-management progressively',
            type: 'physical',
            description:
              'Showering independently, hair washing, dental care without prompting, deodorant use. The handover from parent-managed to self-managed happens between 7-12.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-33-2',
        name: 'Navigation & Travel Independence',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Agree and practise "what to do if lost" protocol',
            type: 'mental',
            description:
              'Stay where you are, find a shop worker or parent with children, know your address, know a phone number. Practise the script.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Ensure children know their full address and parent phone numbers',
            type: 'mental',
            description:
              "By age 6, a child should know their home address and at least one parent's phone number from memory. Practise regularly.",
            burnoutRisk: 'critical',
          },
          {
            title: 'Teach children to navigate familiar routes independently',
            type: 'mental',
            description:
              "Walk to school alone (age-dependent on route safety), navigate to a friend's house, use local shops. Build gradually from accompanied to independent.",
            burnoutRisk: 'high',
          },
          {
            title: 'Teach public transport use progressively from age 10',
            type: 'mental',
            description:
              'First accompanied, then shadowed, then solo on familiar routes. Bus numbers, timetables, tapping in/out, what to do if they miss a stop.',
            burnoutRisk: 'high',
          },
          {
            title: 'Teach road safety appropriate to independence level',
            type: 'mental',
            description:
              'Crossing roads, pedestrian crossings, visibility at night, cycle safety. The teaching must precede the independence by months.',
            burnoutRisk: 'critical',
          },
        ],
      },
    ],
  },
  {
    id: 34,
    name: 'Work From Home & Hybrid Work',
    icon: '🏠',
    tasks: [
      {
        id: 'tpl-34-0',
        name: 'Home Office Setup & Maintenance',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Childproof the home office for safety and document security',
            type: 'physical',
            description:
              'Lock screen when stepping away, secure confidential papers, keep cables and equipment safe from small children.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Ensure reliable broadband and backup connectivity plan',
            type: 'physical',
            description:
              'Test speed for video calls. Have phone hotspot as backup. Broadband failure during a client presentation is a career risk.',
            burnoutRisk: 'high',
          },
          {
            title: 'Establish a dedicated workspace with door or visual boundary',
            type: 'physical',
            description:
              'Working from the kitchen table with children present is not remote working - it is simultaneous failure at both tasks. Physical separation is essential.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Maintain professional-quality equipment: screen, chair, lighting, audio',
            type: 'physical',
            description:
              'Employer may fund equipment. Proper ergonomic setup prevents back pain, eye strain, and projects professionalism on video calls.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-34-1',
        name: 'School Holiday WFH Logistics',
        frequency: 'Seasonal',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Coordinate WFH days between both adults to share holiday cover',
            type: 'mental',
            description:
              'If both adults can WFH, alternate intensive-work days and primary-carer days. Both doing both simultaneously means both do both badly.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Manage own guilt about screen time used as childcare during WFH',
            type: 'mental',
            description:
              'Extended screen time on WFH days is a survival strategy, not a parenting failure. Compensate on non-working days rather than adding guilt to an already stressful situation.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Plan childcare or activity coverage for every working day',
            type: 'mental',
            description:
              'Every school holiday day where an adult works from home needs a childcare plan. Assuming children will self-entertain guarantees neither work nor childcare succeed.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Pre-prepare activity boxes and entertainment for independent play',
            type: 'physical',
            description:
              'Craft boxes, puzzle sets, building projects, pre-downloaded content. Novelty items reserved specifically for WFH days maintain engagement longer.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Reduce meeting load during school holidays where possible',
            type: 'mental',
            description:
              'Block calendar for school holiday weeks, shift meetings to non-cover days, batch focused work into early morning or evening. Communicate proactively with team.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-34-2',
        name: 'WFH Boundary Management',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Create visual signals for availability status',
            type: 'physical',
            description:
              'Green card on door = can interrupt. Red card = do not disturb unless emergency. Simple systems work better than verbal rules for young children.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Establish and communicate working hours to all family members',
            type: 'mental',
            description:
              'When the door is closed, parent is working. Explain in age-appropriate terms. Consistent enforcement teaches children to respect the boundary.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage video call interruptions without overreacting',
            type: 'mental',
            description:
              'Children will appear on screen. Colleagues understand. Have a calm removal plan rather than angry reactions that create distress and guilt.',
            burnoutRisk: 'medium',
          },
          {
            title: "Schedule breaks to align with children's needs",
            type: 'mental',
            description:
              'Lunch with the family, school pickup, afternoon snack time. Strategic break placement maintains connection without destroying productivity.',
            burnoutRisk: 'high',
          },
          {
            title: 'Transition deliberately between work mode and parent mode',
            type: 'mental',
            description:
              'A 10-minute ritual between closing the laptop and engaging with children: change clothes, make tea, brief walk. Without transition, work stress contaminates family time.',
            burnoutRisk: 'high',
          },
        ],
      },
    ],
  },
  {
    id: 35,
    name: 'SEND & Additional Needs',
    icon: '♿',
    tasks: [
      {
        id: 'tpl-35-0',
        name: 'Assessment & Diagnosis Pathway',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Navigate NHS waiting lists and consider private assessment',
            type: 'mental',
            description:
              'NHS autism/ADHD assessment waits can exceed 2-3 years. Research private assessment options, costs, and whether the NHS will accept private diagnoses.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Prepare for and attend diagnostic assessments',
            type: 'physical',
            description:
              'Gather school reports, developmental history, video evidence of behaviours. Attend with written notes. These appointments determine access to support.',
            burnoutRisk: 'high',
          },
          {
            title: 'Process the emotional impact of a diagnosis on the family',
            type: 'mental',
            description:
              'Grief for the expected trajectory, relief at having answers, anxiety about the future. Both parents process differently. Seek peer support groups.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Recognise early signs that a child may have additional needs',
            type: 'mental',
            description:
              'Delayed speech, sensory sensitivities, social difficulties, learning gaps, behavioural patterns. Trust parental instinct - you know your child better than any checklist.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Request initial assessment from GP or school SENCO',
            type: 'physical',
            description:
              'Put the request in writing. Verbal requests get lost. Document every concern with dates and specific examples. Schools have a legal duty to assess.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Research the condition thoroughly from evidence-based sources',
            type: 'mental',
            description:
              'Avoid social media misinformation. NHS, NICE guidelines, established charities (NAS, ADDISS, Mencap). Build knowledge to advocate effectively.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-35-1',
        name: 'Daily SEND Management',
        frequency: 'Daily',
        suggestedRecurrence: 'daily',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Adapt daily routines for predictability and reduced anxiety',
            type: 'mental',
            description:
              'Visual schedules, transition warnings, consistent sequences. Routine changes require advance preparation. Surprises cause disproportionate distress.',
            burnoutRisk: 'high',
          },
          {
            title: 'Communicate daily with school about needs and incidents',
            type: 'mental',
            description:
              'Home-school diary, email updates, pickup briefings. Children with SEND need tighter communication loops between home and school.',
            burnoutRisk: 'high',
          },
          {
            title: 'Implement and maintain therapeutic strategies at home',
            type: 'physical',
            description:
              'Speech exercises, sensory diet activities, social stories, visual timetables, occupational therapy exercises. Consistency between home and school is essential.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage medication for ADHD, epilepsy, or other conditions',
            type: 'physical',
            description:
              'Timing, dosage monitoring, side effect tracking, prescription renewals, school medication forms. Missing doses has immediate behavioural or medical impact.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Manage sensory environment to reduce overload and meltdowns',
            type: 'mental',
            description:
              'Noise levels, lighting, clothing textures, food textures, crowded spaces. Anticipate triggers and modify the environment proactively.',
            burnoutRisk: 'high',
          },
          {
            title: 'Support siblings who may feel overlooked or resentful',
            type: 'mental',
            description:
              'Siblings of children with SEND often receive less attention, carry emotional burden, and feel guilt about their own frustrations. Proactive support is essential.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-35-2',
        name: 'EHCP & Legal Framework',
        frequency: 'Annual',
        suggestedRecurrence: 'yearly',
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Apply for Disability Living Allowance or Personal Independence Payment',
            type: 'physical',
            description:
              'Lengthy forms requiring detailed evidence of care needs. Describe the worst days, not average days. Seek help from SCOPE or Citizens Advice.',
            burnoutRisk: 'high',
          },
          {
            title: 'Apply for Education, Health and Care Plan assessment',
            type: 'physical',
            description:
              'Write a detailed parental request letter. Include professional reports, school evidence, and specific examples of need. The local authority has 6 weeks to respond.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Attend annual EHCP review and ensure provision is being delivered',
            type: 'physical',
            description:
              'Review whether the school is actually delivering what the EHCP specifies. If not, raise formally in writing. The EHCP is a legal document.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Contribute to EHCP drafting and ensure outcomes are specific and measurable',
            type: 'mental',
            description:
              'Vague outcomes like "will improve social skills" are unenforceable. Push for SMART outcomes: specific, measurable, achievable, relevant, time-bound.',
            burnoutRisk: 'critical',
          },
          {
            title:
              'Maintain comprehensive evidence file of all reports, assessments, and correspondence',
            type: 'physical',
            description:
              'Every letter, email, report, and meeting note filed chronologically. This file is your evidence base for any dispute or tribunal.',
            burnoutRisk: 'high',
          },
          {
            title: 'Prepare for and navigate SEND Tribunal if local authority refuses',
            type: 'mental',
            description:
              'Gather evidence, seek IPSEA or SOS!SEN advice, consider legal representation. Tribunal is stressful but the success rate for parents is high.',
            burnoutRisk: 'critical',
          },
        ],
      },
      {
        id: 'tpl-35-3',
        name: 'SEND Support Network & Respite',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Connect with parent support groups for the specific condition',
            type: 'mental',
            description:
              'Local and online support groups provide practical advice, emotional support, and shared understanding that friends and family often cannot.',
            burnoutRisk: 'high',
          },
          {
            title: 'Coordinate between multiple professionals: SALT, OT, EP, CAMHS, paediatrician',
            type: 'mental',
            description:
              'No professional sees the whole picture. The parent is the integration point. Ensure reports are shared between all parties. Chair your own multi-agency meetings if needed.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Manage parental burnout specific to SEND caregiving',
            type: 'mental',
            description:
              'SEND parents report higher rates of burnout, anxiety, and depression than the general parenting population. Professional support is not optional.',
            burnoutRisk: 'critical',
          },
          {
            title:
              'Plan for transition points: nursery to school, primary to secondary, school to adult services',
            type: 'mental',
            description:
              'Every transition is exponentially harder for children with SEND. Start planning 12-18 months ahead. Visit, prepare social stories, arrange extra settling time.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Research and apply for respite care provision',
            type: 'physical',
            description:
              'Short breaks, holiday schemes for children with disabilities, overnight respite. Often available through local authority or charities but require application.',
            burnoutRisk: 'high',
          },
          {
            title: "Train and brief all caregivers on the child's specific needs",
            type: 'mental',
            description:
              'Grandparents, babysitters, holiday clubs all need written guidance on triggers, strategies, medication, and emergency protocols specific to the child.',
            burnoutRisk: 'high',
          },
        ],
      },
    ],
  },
  {
    id: 36,
    name: 'Caring for Elderly Parents',
    icon: '👴',
    tasks: [
      {
        id: 'tpl-36-0',
        name: 'Care Transition Management',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: "Clear, sort, and manage parent's property and possessions",
            type: 'physical',
            description:
              'A lifetime of possessions to sort through. Emotionally charged decisions about what to keep, donate, sell, or discard. Allow months, not days.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage end-of-life planning and funeral arrangements when the time comes',
            type: 'mental',
            description:
              'Advance care planning, DNACPR discussions, hospice involvement, funeral pre-planning. Having these conversations early reduces crisis decision-making.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Manage property sale or rental if parent moves to care',
            type: 'physical',
            description:
              'Estate agent, solicitor, house clearance, property maintenance while empty. Often simultaneous with the emotional upheaval of the care transition.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage the emotional process of a parent moving into care',
            type: 'mental',
            description:
              'Guilt, grief, relief, anger. Both the parent and the adult child experience complex emotions. This is one of the hardest transitions in adult life.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Research care home options and visit shortlisted facilities',
            type: 'physical',
            description:
              'Location, CQC rating, specialist provision (dementia), cost, visiting policies, staff ratios. Visit at different times of day unannounced if possible.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-36-1',
        name: 'Health Monitoring & Medical Support',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Accompany elderly parents to medical appointments',
            type: 'physical',
            description:
              'GP, consultant, hospital. Older adults may not accurately relay information to doctors or remember instructions given. Be present or arrange an advocate.',
            burnoutRisk: 'high',
          },
          {
            title: 'Coordinate between multiple healthcare providers',
            type: 'mental',
            description:
              'GP, district nurse, consultant, physiotherapy, social services. The adult child often becomes the de facto care coordinator.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage hospital admissions and discharge planning',
            type: 'physical',
            description:
              'Visiting, liaising with ward staff, understanding treatment plans, preparing the home for discharge, arranging post-discharge care.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Monitor medication compliance and manage prescriptions',
            type: 'physical',
            description:
              'Pill organisers, pharmacy delivery, checking expiry dates, understanding interactions. Polypharmacy in elderly people is a serious safety risk.',
            burnoutRisk: 'high',
          },
          {
            title: 'Recognise and respond to cognitive decline indicators',
            type: 'mental',
            description:
              'Repeated questions, confusion with finances, missed appointments, personality changes, getting lost on familiar routes. Document observations for GP discussion.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Research and arrange assistive equipment and home adaptations',
            type: 'physical',
            description:
              'Grab rails, stair lifts, walk-in showers, pendant alarms, mobility aids. Occupational therapy assessment via GP referral or private purchase.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-36-2',
        name: 'Legal & Financial Affairs (Elderly Parents)',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Apply for Attendance Allowance and other elderly benefits',
            type: 'physical',
            description:
              'Attendance Allowance for over-65s who need care. Council tax reduction, pension credit, blue badge. Each has its own application process.',
            burnoutRisk: 'high',
          },
          {
            title: 'Arrange Lasting Power of Attorney while parent has capacity',
            type: 'mental',
            description:
              'LPA for health and welfare AND property/finances. Must be done while the parent has mental capacity. Registering with OPG takes 8-10 weeks.',
            burnoutRisk: 'critical',
          },
          {
            title: "Manage parent's finances if LPA is activated",
            type: 'physical',
            description:
              'Bills, banking, pension collection, benefits claims, property maintenance costs. Full financial management with legal accountability and record-keeping.',
            burnoutRisk: 'high',
          },
          {
            title: 'Navigate care home funding and local authority assessments',
            type: 'mental',
            description:
              'Self-funding threshold, deferred payment agreements, deprivation of assets rules. The financial framework for care homes is complex and high-stakes.',
            burnoutRisk: 'critical',
          },
          {
            title: "Review and update parent's will and estate planning",
            type: 'mental',
            description:
              'Ensure will reflects current wishes. Discuss inheritance, funeral preferences, organ donation wishes while conversations are still possible.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-36-3',
        name: 'Practical Daily Support (Elderly Parents)',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Assist with household tasks parent can no longer manage',
            type: 'physical',
            description:
              'Cleaning, laundry, garden maintenance, shopping, changing lightbulbs, managing bins. These tasks accumulate as ability declines.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Coordinate with siblings on care responsibilities equitably',
            type: 'mental',
            description:
              'Distance, availability, relationship dynamics. One sibling typically shoulders the majority. Explicit discussion and fair distribution prevents family fractures.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Maintain regular social contact to combat isolation',
            type: 'mental',
            description:
              'Phone calls, visits, arranging social activities, connecting with day centres or befriending services. Social isolation accelerates cognitive and physical decline.',
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor home safety and fall prevention',
            type: 'physical',
            description:
              'Remove trip hazards, ensure adequate lighting, check heating works, maintain smoke alarms, check for scam mail. Falls are the leading cause of injury in elderly people.',
            burnoutRisk: 'high',
          },
          {
            title: 'Provide or arrange regular meals and nutrition monitoring',
            type: 'physical',
            description:
              'Cooking and delivering meals, arranging Meals on Wheels, monitoring fridge contents for expired food, ensuring adequate nutrition and hydration.',
            burnoutRisk: 'high',
          },
          {
            title: 'Provide transport to appointments, shops, and social activities',
            type: 'physical',
            description:
              'Driving or arranging transport. Loss of driving ability is a major independence milestone. Manage the emotional impact alongside the practical logistics.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-36-4',
        name: 'Sandwich Generation Self-Care',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: "Access Carer's Assessment from local authority",
            type: 'physical',
            description:
              'Carers have a legal right to an assessment of their own needs. This can unlock respite, support services, and financial assistance.',
            burnoutRisk: 'high',
          },
          {
            title: 'Protect family time from being entirely consumed by elder care',
            type: 'mental',
            description:
              "Children need their parent's attention. Elder care can invisibly consume every spare hour. Protect dedicated family time and children's activities.",
            burnoutRisk: 'high',
          },
          {
            title:
              'Recognise the unique burnout risk of caring for children AND parents simultaneously',
            type: 'mental',
            description:
              'The sandwich generation faces demands from above and below with their own needs compressed in between. This is a recognised burnout risk factor.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Set boundaries on caregiving availability without guilt',
            type: 'mental',
            description:
              'You cannot be available 24/7 to both your children and your parents. Define what you can offer and communicate it clearly. Guilt is not a care plan.',
            burnoutRisk: 'critical',
          },
        ],
      },
    ],
  },
  {
    id: 37,
    name: 'Blended Families & Co-Parenting',
    icon: '👨‍👩‍👧',
    tasks: [
      {
        id: 'tpl-37-0',
        name: 'Blended Family Integration',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Create new family traditions while respecting existing ones',
            type: 'mental',
            description:
              'Blended families need their own rituals and identity. But existing traditions with the other parent must not be displaced. Both can coexist.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Introduce new partners to children gradually and with care',
            type: 'mental',
            description:
              "Minimum 6 months of stable relationship before introduction. Brief outings first, not overnight. Follow the child's pace, not the adult's desire.",
            burnoutRisk: 'high',
          },
          {
            title: 'Manage jealousy and fairness between biological and step-children',
            type: 'mental',
            description:
              'Perceived favouritism is the primary source of blended family conflict. Conscious, visible equity in time, attention, and resources.',
            burnoutRisk: 'high',
          },
          {
            title: 'Navigate the step-parent role without overstepping',
            type: 'mental',
            description:
              'Step-parents should not discipline initially. Build relationship through positive interactions. The biological parent remains the primary authority figure.',
            burnoutRisk: 'high',
          },
          {
            title: 'Protect couple relationship amidst blended family complexity',
            type: 'mental',
            description:
              'Blended families have a higher divorce rate. Deliberate couple time, aligned parenting approach, and professional support when needed.',
            burnoutRisk: 'critical',
          },
        ],
      },
      {
        id: 'tpl-37-1',
        name: "Children's Emotional Support Through Separation",
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Facilitate ongoing relationship with both parents actively',
            type: 'mental',
            description:
              'Phone calls, video calls, photos of absent parent in the home. Children need to feel that loving both parents is safe and encouraged.',
            burnoutRisk: 'high',
          },
          {
            title: "Manage children's relationships with step-parents and step-siblings",
            type: 'mental',
            description:
              "New partners and their children require careful, gradual introduction. Do not force bonding. Respect the child's pace. Loyalty conflicts are normal.",
            burnoutRisk: 'high',
          },
          {
            title: 'Monitor for emotional and behavioural changes during adjustment',
            type: 'mental',
            description:
              'Regression, anxiety, aggression, school performance decline, sleep disruption. Professional support (school counsellor, CAMHS) if issues persist beyond 3-6 months.',
            burnoutRisk: 'high',
          },
          {
            title: 'Never disparage the other parent in front of children',
            type: 'mental',
            description:
              "Regardless of personal feelings. Children identify with both parents. Criticism of one parent is experienced as criticism of half the child's identity.",
            burnoutRisk: 'critical',
          },
          {
            title: 'Seek professional family mediation when co-parenting communication breaks down',
            type: 'mental',
            description:
              'Family mediators, collaborative lawyers, parenting coordinators. Court should be the last resort. Mediation protects children from adversarial processes.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Support children through the transition with age-appropriate honesty',
            type: 'mental',
            description:
              'Children need to know: it is not their fault, both parents still love them, the practical arrangements. Repeat these messages frequently.',
            burnoutRisk: 'critical',
          },
        ],
      },
      {
        id: 'tpl-37-2',
        name: 'Co-Parenting Communication & Logistics',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Agree on consistent rules and boundaries across both households',
            type: 'mental',
            description:
              'Bedtimes, screen time, homework expectations, discipline approaches. Complete consistency is unrealistic but core rules should align to prevent child manipulation.',
            burnoutRisk: 'high',
          },
          {
            title: 'Coordinate school communications and events between both parents',
            type: 'mental',
            description:
              "Both parents should receive school emails, attend parents' evenings (together or separately), and be listed as emergency contacts. No parent should be informationally excluded.",
            burnoutRisk: 'high',
          },
          {
            title: 'Ensure children have essentials at both homes',
            type: 'physical',
            description:
              'Medication, school uniform, comfort items, homework. Duplicate what you can. Pack transfer bags for items that must travel. Never make the child responsible for logistics.',
            burnoutRisk: 'high',
          },
          {
            title: 'Maintain respectful, business-like communication with co-parent',
            type: 'mental',
            description:
              'Use a parenting app (OurFamilyWizard, AppClose) or structured email. Keep communication child-focused. Do not use children as messengers.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Manage holiday and birthday scheduling equitably',
            type: 'mental',
            description:
              'Christmas, birthdays, school holidays, special occasions. Alternate fairly and decide well in advance. Children should not be forced to choose.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage the custody schedule and handover logistics',
            type: 'physical',
            description:
              'Shared calendar with pickup/drop-off times, locations, and responsibilities. Consistency reduces anxiety for children. Last-minute changes require advance notice.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-37-3',
        name: 'Legal & Financial Framework (Separation)',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Arrange child maintenance payments fairly',
            type: 'mental',
            description:
              'CMS calculator as baseline. Consider additional costs: school fees, childcare, activities, clothing. Regular review as circumstances change.',
            burnoutRisk: 'high',
          },
          {
            title: 'Establish formal custody and child arrangement orders',
            type: 'physical',
            description:
              'Mediation first, then court if necessary. Document the agreed arrangement. Informal agreements fail under pressure.',
            burnoutRisk: 'critical',
          },
          {
            title: 'Manage financial separation: assets, debts, and property',
            type: 'physical',
            description:
              "Solicitor advice, financial disclosure, consent orders. Protect children's housing stability as the primary concern.",
            burnoutRisk: 'critical',
          },
          {
            title:
              'Update all legal documents: will, life insurance beneficiaries, emergency contacts',
            type: 'physical',
            description:
              "Separation invalidates many existing legal arrangements. Update immediately to protect children's interests.",
            burnoutRisk: 'critical',
          },
        ],
      },
    ],
  },
  {
    id: 38,
    name: 'Religious & Spiritual Practice',
    icon: '🕊️',
    tasks: [
      {
        id: 'tpl-38-0',
        name: 'Dietary & Calendar Observances',
        frequency: 'Ongoing',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Balance religious observance with secular family life',
            type: 'mental',
            description:
              'When children attend secular schools, have non-religious friends, or question faith. Support exploration while maintaining family values.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Communicate religious needs to school and employers',
            type: 'mental',
            description:
              'Absence for religious observance, dietary requirements at school, fasting accommodations, modesty requirements for PE/swimming.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Maintain religious dietary requirements in household meal planning',
            type: 'physical',
            description:
              'Halal, kosher, vegetarian for religious reasons, fasting periods. Source appropriate food, maintain separate preparation if required, communicate to schools.',
            burnoutRisk: 'high',
          },
          {
            title: 'Manage religious fasting periods around family needs',
            type: 'mental',
            description:
              'Ramadan, Lent, Yom Kippur. Adults fasting while caring for non-fasting children requires energy management and adapted routines.',
            burnoutRisk: 'high',
          },
          {
            title: 'Plan and celebrate religious holidays and festivals',
            type: 'physical',
            description:
              'Christmas, Eid, Diwali, Hanukkah, Passover, Vesak. Each requires specific preparation: food, decorations, gifts, family gatherings, community events.',
            burnoutRisk: 'medium',
          },
        ],
      },
      {
        id: 'tpl-38-1',
        name: 'Religious Milestones & Sacraments',
        frequency: 'As needed',
        suggestedRecurrence: null,
        suggestedPriority: 'low',
        subtasks: [
          {
            title: 'Manage religious education choices: faith schools, supplementary schools',
            type: 'mental',
            description:
              'Faith school admissions (church attendance requirements, supplementary forms), weekend religious schools (madrasa, cheder, Sunday school).',
            burnoutRisk: 'medium',
          },
          {
            title: 'Navigate interfaith family decisions respectfully',
            type: 'mental',
            description:
              'When parents have different faiths or levels of observance: which traditions to follow, how to explain differences to children, extended family expectations.',
            burnoutRisk: 'high',
          },
          {
            title:
              'Prepare children for religious milestones: baptism, first communion, bar/bat mitzvah, confirmation',
            type: 'physical',
            description:
              'Classes, preparation sessions, appropriate clothing, guest management, celebration planning. Each milestone involves weeks or months of preparation.',
            burnoutRisk: 'high',
          },
        ],
      },
      {
        id: 'tpl-38-2',
        name: 'Weekly Worship & Community',
        frequency: 'Weekly',
        suggestedRecurrence: 'weekly',
        suggestedPriority: 'medium',
        subtasks: [
          {
            title: 'Maintain religious education at home aligned with family values',
            type: 'mental',
            description:
              'Prayer routines, scripture reading, ethical discussions, religious media. Consistency between home practice and community practice reinforces values.',
            burnoutRisk: 'medium',
          },
          {
            title: 'Participate in faith community activities and events',
            type: 'physical',
            description:
              'Sunday school, youth groups, community meals, study groups, volunteering. Faith community involvement builds social support and identity.',
            burnoutRisk: 'low',
          },
          {
            title: 'Prepare family for and attend weekly worship or spiritual gathering',
            type: 'physical',
            description:
              "Appropriate clothing, timing, children's behaviour management during service, age-appropriate engagement. This is a logistical task as much as a spiritual one.",
            burnoutRisk: 'medium',
          },
        ],
      },
    ],
  },
];
