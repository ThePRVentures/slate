import { emptyDiscovery, CRITERIA, LENSES } from '../shared/discovery.js';

// Synthetic data used only in isolated tests, never in a user's workspace.
export function discoveryFixture() {
  const d = emptyDiscovery();
  d.brief = { offering: 'Invoice matching service', buyer: 'Finance teams', goal: 'Find a reachable market', geography: 'EU', dealSize: 'EUR 20k+', exclusions: 'Owner drivers', constraints: 'Remote delivery only', sources: 'Internal case review', lead: 'Test lead', reviewDate: '2026-12-31', caveats: 'Synthetic test, not research' };
  d.ideas = [{ id: 'idea1', name: 'Freight finance', angle: 'Industry', reason: 'Recurring matching workflow', source: 'https://example.com/freight' }, { id: 'idea2', name: 'Distributor finance', angle: 'Look-alike', reason: 'Similar payable workflow', source: 'https://example.com/distributors' }];
  d.segments = [{ id: 'seg1', name: 'EU freight teams', buyer: 'Finance lead', problem: 'Invoice matching', industry: 'Freight', geography: 'EU', size: '50–500 employees', includes: 'EU freight operators with central finance', excludes: 'Owner drivers', findMethod: 'Association member directory with employee filter', ideaIds: ['idea1'] }];
  d.evidence = LENSES.map((lens, i) => ({ id: 'ev' + i, segmentId: 'seg1', lens, claim: 'Synthetic ' + lens + ' finding', quote: 'Synthetic quote', url: 'https://example.com/' + lens.toLowerCase(), date: '2026-12-31', scope: 'EU freight, 2026, central finance', kind: 'Proxy', direction: i === 3 ? 'Opposing' : 'Supporting', confidence: 'Medium', interpretation: 'Needs primary verification', method: 'Illustrative calculation, companies as units', gaps: 'Synthetic test source only' }));
  d.scores = CRITERIA.map(([criterion], i) => ({ id: 'score' + i, segmentId: 'seg1', criterion, value: [3, 4, 5, 4, 2, 5, 4][i], reason: 'Supported by test evidence', evidenceIds: ['ev0'] }));
  d.reviews = [{ id: 'review1', segmentId: 'seg1', reviewer: 'Test skeptic', date: '2026-12-31', notes: 'Reopened each source and checked units and buyer.' }];
  d.decisions = [{ id: 'decision1', segmentId: 'seg1', tier: 'A', reason: 'Fit and accessibility', condition: 'Revisit when direct evidence arrives', filters: 'EU freight, 50–500 staff, central finance', exclusions: 'Owner drivers', queries: 'Freight association directory / central finance' }];
  d.commitment = { lead: 'Test lead', recipient: 'Company researcher', date: '2026-12-31', caveats: 'Proxies require primary validation' };
  return d;
}