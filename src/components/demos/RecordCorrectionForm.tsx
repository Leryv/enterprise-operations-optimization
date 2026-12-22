import { AlertCircle } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { useAppDispatch, useAppSelector } from '../../store';
import { clearValidationError, correctRecord } from '../../store/operationsSlice';
import type { OperationalRecord, RecordProcessingState } from '../../types/domain';

interface RecordCorrectionFormProps {
  record: OperationalRecord;
}

const ZONES = ['Zone North', 'Zone South', 'Zone East', 'Zone West', 'Zone Central'];
const STATES: RecordProcessingState[] = ['Pending', 'Verified', 'Adjusted'];

function currentTimestampLabel(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}

export function RecordCorrectionForm({ record }: RecordCorrectionFormProps) {
  const dispatch = useAppDispatch();
  const validationError = useAppSelector((s) => s.operations.lastValidationError);
  const menuLoggingEnabled = useAppSelector((s) => s.operations.menuLoggingEnabled);
  const correctionLoggingEnabled = useAppSelector(
    (s) => s.operations.menuChannels.correction,
  );

  const [facilityZone, setFacilityZone] = useState(record.facilityZone);
  const [quantity, setQuantity] = useState(String(record.quantity));
  const [processingState, setProcessingState] = useState<RecordProcessingState>(
    record.processingState,
  );
  const [referenceNote, setReferenceNote] = useState(record.referenceNote);
  const [changedBy, setChangedBy] = useState('');
  const [reason, setReason] = useState('');

  useEffect(() => {
    setFacilityZone(record.facilityZone);
    setQuantity(String(record.quantity));
    setProcessingState(record.processingState);
    setReferenceNote(record.referenceNote);
    setReason('');
    dispatch(clearValidationError());
  }, [
    record.id,
    record.facilityZone,
    record.quantity,
    record.processingState,
    record.referenceNote,
    dispatch,
  ]);

  const willLog = menuLoggingEnabled && correctionLoggingEnabled;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const numericQty = Number(quantity);

    dispatch(
      correctRecord({
        recordId: record.id,
        updates: {
          facilityZone,
          quantity: numericQty,
          processingState,
          referenceNote,
        },
        changedBy,
        reason,
        timestamp: currentTimestampLabel(),
      }),
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-border bg-surface p-5"
      aria-labelledby="correction-form-heading"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 id="correction-form-heading" className="text-base font-semibold text-text">
            Data Correction — <span className="font-mono">{record.id}</span>
          </h3>
          <p className="mt-0.5 text-xs text-text-muted">
            Batch <span className="font-mono">{record.batchCode}</span> · {record.recordType}
          </p>
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
            willLog ? 'badge-success' : 'badge-warning'
          }`}
        >
          {willLog ? 'Will write audit entry' : 'Audit logging off'}
        </span>
      </div>

      {validationError && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2 rounded-md border border-border badge-danger px-3 py-2 text-sm"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{validationError}</p>
        </div>
      )}

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="corr-zone" className="block text-xs font-semibold text-text">
            Facility Zone
          </label>
          <select
            id="corr-zone"
            value={facilityZone}
            onChange={(e) => setFacilityZone(e.target.value)}
            className="mt-1 w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
          >
            {ZONES.map((zone) => (
              <option key={zone} value={zone}>
                {zone}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="corr-quantity" className="block text-xs font-semibold text-text">
            Quantity (current: {record.quantity})
          </label>
          <input
            id="corr-quantity"
            type="number"
            min="1"
            step="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="mt-1 w-full rounded-md border border-border bg-bg px-3 py-2 font-mono text-sm text-text"
          />
        </div>

        <div>
          <label htmlFor="corr-state" className="block text-xs font-semibold text-text">
            Processing State
          </label>
          <select
            id="corr-state"
            value={processingState}
            onChange={(e) => setProcessingState(e.target.value as RecordProcessingState)}
            className="mt-1 w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
          >
            {STATES.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="corr-changed-by" className="block text-xs font-semibold text-text">
            Changed By <span className="text-accent">*</span>
          </label>
          <input
            id="corr-changed-by"
            type="text"
            required
            placeholder="e.g., ops.reviewer"
            value={changedBy}
            onChange={(e) => setChangedBy(e.target.value)}
            className="mt-1 w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="corr-note" className="block text-xs font-semibold text-text">
            Reference Note
          </label>
          <input
            id="corr-note"
            type="text"
            value={referenceNote}
            onChange={(e) => setReferenceNote(e.target.value)}
            className="mt-1 w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="corr-reason" className="block text-xs font-semibold text-text">
            Reason for Correction <span className="text-accent">*</span>
          </label>
          <textarea
            id="corr-reason"
            required
            rows={2}
            placeholder="Explain why this record requires correction..."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="mt-1 w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-text"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-text-muted">
          Required fields (*) are validated inside the Redux reducer.
        </p>
        <button
          type="submit"
          className="inline-flex min-h-[38px] items-center justify-center rounded-md bg-accent px-4 py-2 text-sm font-semibold text-accent-contrast transition-opacity hover:opacity-90"
        >
          Apply Correction
        </button>
      </div>
    </form>
  );
}
