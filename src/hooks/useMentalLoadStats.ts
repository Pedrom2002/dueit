import { useMemo } from 'react';
import type { Task } from '@/src/types';

export interface LoadBreakdown {
  my: number;
  partner: number;
  total: number;
  myPercent: number;
}

export interface MentalLoadStats {
  mental: LoadBreakdown;
  physical: LoadBreakdown;
  uncategorizedCount: number;
  imbalanceAlert: 'none' | 'mild' | 'severe';
}

/**
 * Computes mental vs physical load distribution per partner
 * from completed tasks' subtasks within a given period.
 *
 * Subtasks without `subtaskType` default to "physical".
 * Tasks without subtasks count as 1 physical unit each.
 */
export function useMentalLoadStats(
  tasks: Task[],
  userId: string | undefined,
  partnerId: string | undefined,
  period: 'week' | 'month',
): MentalLoadStats {
  return useMemo(() => {
    const now = new Date();
    const cutoff =
      period === 'week'
        ? new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7)
        : new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());

    const completed = tasks.filter(
      (tk) => tk.status === 'completed' && tk.completedAt && tk.completedAt >= cutoff,
    );

    let myMental = 0;
    let myPhysical = 0;
    let partnerMental = 0;
    let partnerPhysical = 0;
    let uncategorizedCount = 0;

    for (const task of completed) {
      if (task.subtasks.length === 0) {
        // No subtasks — count the task itself as 1 physical unit
        if (task.completedBy === userId) myPhysical++;
        else if (task.completedBy === partnerId) partnerPhysical++;
        uncategorizedCount++;
        continue;
      }

      for (const sub of task.subtasks) {
        if (!sub.completed) continue;

        const type = sub.subtaskType ?? 'physical';
        const completedByUser = sub.completedBy === userId;
        const completedByPartner = sub.completedBy === partnerId;

        // If subtask has no completedBy, attribute to task completer
        const isMyWork = completedByUser || (!sub.completedBy && task.completedBy === userId);
        const isPartnerWork =
          completedByPartner || (!sub.completedBy && task.completedBy === partnerId);

        if (!sub.subtaskType) uncategorizedCount++;

        if (type === 'mental') {
          if (isMyWork) myMental++;
          else if (isPartnerWork) partnerMental++;
        } else {
          if (isMyWork) myPhysical++;
          else if (isPartnerWork) partnerPhysical++;
        }
      }
    }

    const mentalTotal = myMental + partnerMental;
    const physicalTotal = myPhysical + partnerPhysical;

    const myTotal = myMental + myPhysical;
    const partnerTotal = partnerMental + partnerPhysical;
    const overallTotal = myTotal + partnerTotal;
    const dominantPercent = overallTotal > 0 ? Math.max(myTotal, partnerTotal) / overallTotal : 0.5;

    let imbalanceAlert: MentalLoadStats['imbalanceAlert'] = 'none';
    if (overallTotal >= 5) {
      if (dominantPercent > 0.7) imbalanceAlert = 'severe';
      else if (dominantPercent > 0.6) imbalanceAlert = 'mild';
    }

    return {
      mental: {
        my: myMental,
        partner: partnerMental,
        total: mentalTotal,
        myPercent: mentalTotal > 0 ? myMental / mentalTotal : 0.5,
      },
      physical: {
        my: myPhysical,
        partner: partnerPhysical,
        total: physicalTotal,
        myPercent: physicalTotal > 0 ? myPhysical / physicalTotal : 0.5,
      },
      uncategorizedCount,
      imbalanceAlert,
    };
  }, [tasks, userId, partnerId, period]);
}
