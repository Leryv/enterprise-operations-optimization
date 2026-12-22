import { Search } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store';
import {
  selectRecord,
  setSearchQuery,
  setStatusFilter,
  type StatusFilterValue,
} from '../../store/operationsSlice';
import { AuditLogViewer } from './AuditLogViewer';
import { CmoEndpointPanel } from './CmoEndpointPanel';
import { CreateRecordPanel } from './CreateRecordPanel';
import { OperationsToolbar } from './OperationsToolbar';
import { RecordCorrectionForm } from './RecordCorrectionForm';

interface OperationsOptimizationDemoProps {
  disclaimer: string;
}

const FILTERS: Array<{ value: StatusFilterValue; label: string }> = [
  { value: 'ALL', label: 'All' },
  { value: 'Pending', label: 'Pending' },
  { value: 'Verified', label: 'Verified' },
  { value: 'Adjusted', label: 'Adjusted' },
];

export function OperationsOptimizationDemo({
  disclaimer,
}: OperationsOptimizationDemoProps) {
  const dispatch = useAppDispatch();
  const records = useAppSelector((s) => s.operations.records);
  const searchQuery = useAppSelector((s) => s.operations.searchQuery);
  const statusFilter = useAppSelector((s) => s.operations.statusFilter);
  const selectedRecordId = useAppSelector((s) => s.operations.selectedRecordId);

  const query = searchQuery.trim().toLowerCase();
  const filteredRecords = records.filter((record) => {
    const matchesStatus = statusFilter === 'ALL' || record.processingState === statusFilter;
    const matchesQuery =
      !query ||
      record.id.toLowerCase().includes(query) ||
      record.batchCode.toLowerCase().includes(query) ||
      record.facilityZone.toLowerCase().includes(query) ||
      record.recordType.toLowerCase().includes(query) ||
      record.updatedBy.toLowerCase().includes(query);
    return matchesStatus && matchesQuery;
  });

  const selectedRecord =
    records.find((r) => r.id === selectedRecordId) ?? filteredRecords[0] ?? records[0];

  return (
    <div className="space-y-6">
      <OperationsToolbar disclaimer={disclaimer} />

      <div className="rounded-lg border border-border bg-surface p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-sm">
            <label htmlFor="ops-search" className="sr-only">
              Search operational records
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
              aria-hidden="true"
            />
            <input
              id="ops-search"
              type="search"
              value={searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              placeholder="Search ID, batch, zone, type..."
              className="w-full rounded-md border border-border bg-bg py-2 pl-9 pr-3 text-sm text-text"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((filter) => {
              const active = statusFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => dispatch(setStatusFilter(filter.value))}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                    active
                      ? 'border-accent bg-accent text-accent-contrast'
                      : 'border-border bg-surface-muted text-text hover:border-accent'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-2.5 text-xs text-text-muted" aria-live="polite">
          Showing {filteredRecords.length} of {records.length} mock records. Search response context: ~20 s → ~10 s (reported; measurement details pending).
        </p>

        <div className="mt-4 overflow-x-auto rounded-md border border-border">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <caption className="sr-only">
              Mock operational batch records available for inspection and audited correction
            </caption>
            <thead className="bg-surface-muted text-xs uppercase tracking-wide text-text-muted">
              <tr>
                <th scope="col" className="px-3.5 py-2.5 font-semibold">Record ID</th>
                <th scope="col" className="px-3.5 py-2.5 font-semibold">Batch / Type</th>
                <th scope="col" className="px-3.5 py-2.5 font-semibold">Zone</th>
                <th scope="col" className="px-3.5 py-2.5 font-semibold">Qty</th>
                <th scope="col" className="px-3.5 py-2.5 font-semibold">State</th>
                <th scope="col" className="px-3.5 py-2.5 font-semibold">Updated By</th>
                <th scope="col" className="px-3.5 py-2.5 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-3.5 py-6 text-center text-sm text-text-muted">
                    No mock records match the current search or filter.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((record) => {
                  const isSelected = selectedRecord?.id === record.id;
                  return (
                    <tr
                      key={record.id}
                      className={isSelected ? 'bg-surface-muted/70' : 'bg-surface'}
                    >
                      <td className="px-3.5 py-2.5 font-mono text-xs font-semibold text-text">
                        {record.id}
                      </td>
                      <td className="px-3.5 py-2.5">
                        <span className="block font-mono text-xs text-text">{record.batchCode}</span>
                        <span className="text-xs text-text-muted">{record.recordType}</span>
                      </td>
                      <td className="px-3.5 py-2.5 text-text">{record.facilityZone}</td>
                      <td className="px-3.5 py-2.5 font-mono text-text">{record.quantity}</td>
                      <td className="px-3.5 py-2.5">
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                            record.processingState === 'Verified'
                              ? 'badge-success'
                              : record.processingState === 'Adjusted'
                                ? 'badge-info'
                                : 'badge-warning'
                          }`}
                        >
                          {record.processingState}
                        </span>
                      </td>
                      <td className="px-3.5 py-2.5 text-xs text-text-muted">
                        <span className="block text-text">{record.updatedBy}</span>
                        <span>{record.updatedAt}</span>
                      </td>
                      <td className="px-3.5 py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => dispatch(selectRecord(record.id))}
                          aria-label={`Correct record ${record.id}`}
                          className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                            isSelected
                              ? 'border-accent bg-accent text-accent-contrast'
                              : 'border-border bg-surface text-text hover:border-accent'
                          }`}
                        >
                          {isSelected ? 'Editing' : 'Correct'}
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <CreateRecordPanel />

      {selectedRecord && <RecordCorrectionForm record={selectedRecord} />}

      <CmoEndpointPanel />

      <AuditLogViewer />
    </div>
  );
}
