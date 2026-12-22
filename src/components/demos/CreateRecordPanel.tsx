import { Plus } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useAppDispatch } from '../../store';
import { createRecord } from '../../store/operationsSlice';

function currentTimestampLabel(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}

export function CreateRecordPanel() {
  const dispatch = useAppDispatch();
  const [open, setOpen] = useState(false);
  const [batchCode, setBatchCode] = useState('BATCH-G01');
  const [facilityZone, setFacilityZone] = useState('Zone North');
  const [recordType, setRecordType] = useState('Inbound Receipt');
  const [quantity, setQuantity] = useState('50');
  const [createdBy, setCreatedBy] = useState('ops.entry');
  const [referenceNote, setReferenceNote] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    dispatch(
      createRecord({
        batchCode,
        facilityZone,
        recordType,
        quantity: Number(quantity),
        referenceNote,
        createdBy,
        timestamp: currentTimestampLabel(),
      }),
    );
    setBatchCode('BATCH-G02');
    setReferenceNote('');
    setOpen(false);
  }

  return (
    <div className="rounded-lg border border-border bg-surface p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-text">Data Creation Workflow</p>
          <p className="text-xs text-text-muted">
            Simulates logged entry creation (~20 s → ~10 s, reported; measurement details pending).
          </p>
        </div>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-border bg-surface-muted px-3 py-1.5 text-xs font-semibold text-text hover:border-accent"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          {open ? 'Close Form' : 'Create Mock Record'}
        </button>
      </div>

      {open && (
        <form onSubmit={handleSubmit} className="mt-4 grid gap-3 border-t border-border pt-4 sm:grid-cols-3">
          <div>
            <label htmlFor="create-batch" className="block text-xs font-semibold text-text">
              Batch Code
            </label>
            <input
              id="create-batch"
              type="text"
              required
              value={batchCode}
              onChange={(e) => setBatchCode(e.target.value)}
              className="mt-1 w-full rounded-md border border-border bg-bg px-2.5 py-1.5 font-mono text-sm text-text"
            />
          </div>
          <div>
            <label htmlFor="create-zone" className="block text-xs font-semibold text-text">
              Facility Zone
            </label>
            <select
              id="create-zone"
              value={facilityZone}
              onChange={(e) => setFacilityZone(e.target.value)}
              className="mt-1 w-full rounded-md border border-border bg-bg px-2.5 py-1.5 text-sm text-text"
            >
              <option>Zone North</option>
              <option>Zone South</option>
              <option>Zone East</option>
              <option>Zone West</option>
              <option>Zone Central</option>
            </select>
          </div>
          <div>
            <label htmlFor="create-type" className="block text-xs font-semibold text-text">
              Record Type
            </label>
            <select
              id="create-type"
              value={recordType}
              onChange={(e) => setRecordType(e.target.value)}
              className="mt-1 w-full rounded-md border border-border bg-bg px-2.5 py-1.5 text-sm text-text"
            >
              <option>Inbound Receipt</option>
              <option>Dispatch Manifest</option>
              <option>Stock Transfer</option>
              <option>Return Intake</option>
            </select>
          </div>
          <div>
            <label htmlFor="create-qty" className="block text-xs font-semibold text-text">
              Quantity
            </label>
            <input
              id="create-qty"
              type="number"
              min="1"
              required
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="mt-1 w-full rounded-md border border-border bg-bg px-2.5 py-1.5 font-mono text-sm text-text"
            />
          </div>
          <div>
            <label htmlFor="create-by" className="block text-xs font-semibold text-text">
              Created By
            </label>
            <input
              id="create-by"
              type="text"
              required
              value={createdBy}
              onChange={(e) => setCreatedBy(e.target.value)}
              className="mt-1 w-full rounded-md border border-border bg-bg px-2.5 py-1.5 text-sm text-text"
            />
          </div>
          <div>
            <label htmlFor="create-note" className="block text-xs font-semibold text-text">
              Note
            </label>
            <input
              id="create-note"
              type="text"
              placeholder="Optional note"
              value={referenceNote}
              onChange={(e) => setReferenceNote(e.target.value)}
              className="mt-1 w-full rounded-md border border-border bg-bg px-2.5 py-1.5 text-sm text-text"
            />
          </div>
          <div className="sm:col-span-3 flex justify-end">
            <button
              type="submit"
              className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-accent-contrast hover:opacity-90"
            >
              Save Record
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
