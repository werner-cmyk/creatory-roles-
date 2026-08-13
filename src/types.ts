export type TeamType = 'Board of Directors' | 'Brand Management Team' | 'Fulfillment Team' | 'Shared & External';

export interface CreatoryRole {
  id: string;
  title: string;
  team: TeamType;
  mainObjective: string;
  responsibilities: string[];
  outcomes: string[];
  authorityOver: string[];
  doesNotDo: string[];
  reportsTo: string;
  tagColor?: string;
}

export interface TaskRoutingCategory {
  id: string;
  name: string;
  description: string;
  primaryRole: string;
  keyDuties: string[];
  icon: string;
}

export interface EscalationRule {
  id: string;
  concernType: string;
  primaryRole: string;
  secondaryEscalation?: string;
  reason: string;
}

export interface SharedResponsibility {
  id: string;
  title: string;
  description: string;
  breakdown: {
    role: string;
    specificDuty: string;
  }[];
}

export interface WorkflowStep {
  stepNumber: number;
  title: string;
  actor: string;
  description: string;
}

export interface DutySearchResult {
  query: string;
  duty: string;
  primaryRole: string;
  whyBelongs: string;
  whoExecutes: string;
  whoAccountable: string;
  whoApproves: string;
  whoConsultedInformed: string;
  reportsTo: string;
  workflowHandover: string;
  importantBoundaries: string;
  outcomes: string[];
  overlapDistinction?: {
    clientOwner?: string;
    operationalOwner?: string;
    creativeOwner?: string;
    executionOwner?: string;
  };
  isAiGenerated?: boolean;
}
