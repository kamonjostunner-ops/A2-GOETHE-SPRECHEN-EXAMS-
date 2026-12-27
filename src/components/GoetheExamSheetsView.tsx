import React from 'react';
import { CandidateDetails, GoetheKandidatenBlaetterData } from '../types/exam';

interface GoetheSheetProps {
  data: GoetheKandidatenBlaetterData;
  candidateDetails?: CandidateDetails;
  pageNumber: number;
  totalPages?: number;
  editable?: boolean;
  onUpdateData?: (updater: (prev: GoetheKandidatenBlaetterData) => GoetheKandidatenBlaetterData) => void;
  onUpdateCandidate?: (updates: Partial<CandidateDetails>) => void;
}

const SheetFooter: React.FC<{ pageNumber: number; totalPages: number }> = ({
  pageNumber,
  totalPages,
}) => (
  <div className="mt-auto pt-2.5 border-t border-slate-300 flex items-center justify-between text-[9.5px] text-slate-500">
    <span>Goethe-Zertifikat A2 Sprechen</span>
    <span className="font-medium">
      Page {pageNumber} of {totalPages}
    </span>
  </div>
);

const SectionLabel: React.FC<{
  text: string;
  editable?: boolean;
  onChange?: (val: string) => void;
}> = ({ text, editable, onChange }) => (
  <div className="flex items-center gap-2 mb-2">
    <span className="w-[3.5px] h-4 bg-[#b91c1c] shrink-0" />
    {editable && onChange ? (
      <input
        type="text"
        value={text}
        onChange={(e) => onChange(e.target.value)}
        className="w-full text-[13px] font-extrabold text-slate-900 bg-transparent border-b border-dashed border-slate-300 focus:border-blue-600 focus:outline-none print:border-transparent"
      />
    ) : (
      <h3 className="text-[13px] font-extrabold text-slate-900 leading-tight">{text}</h3>
    )}
  </div>
);

export const GoethePage1Sheet: React.FC<GoetheSheetProps> = ({
  data,
  candidateDetails,
  pageNumber = 1,
  totalPages = 4,
  editable = false,
  onUpdateData,
  onUpdateCandidate,
}) => {
  const cleanIdChars = (candidateDetails?.candidateId || '').replace(/[^0-9A-Za-z]/g, '');
  const cleanBirthDigits = (candidateDetails?.birthDate || '').replace(/[^0-9]/g, '');
  const centerAndDate = [candidateDetails?.examCenter, candidateDetails?.examDate]
    .filter(Boolean)
    .join(' · ');

  const renderCharBoxStrip = (count: number, chars: string) =>
    Array.from({ length: count }, (_, idx) => (
      <span
        key={idx}
        className="inline-flex h-[19px] w-[17px] items-center justify-center border border-slate-900 bg-white text-[10px] font-bold text-slate-900 leading-none"
      >
        {chars[idx] || ''}
      </span>
    ));

  const overviewRows = [
    {
      part: 'Teil 1',
      title: data.teil1.title.replace(/^Teil\s*1\s*[–-]\s*/i, '') || 'Fragen zur Person',
      desc: 'Vier Wortkarten ziehen, vier Fragen zur Person stellen und auf Fragen des Partners / der Partnerin antworten.',
      duration: 'ca. 3–4 Min.',
      points: '4 P.',
      page: 'Seite 2',
    },
    {
      part: 'Teil 2',
      title: data.teil2.title.replace(/^Teil\s*2\s*[–-]\s*/i, '') || 'Von sich erzählen',
      desc: 'Eine Aufgabenkarte (Mindmap mit 4 Leitpunkten) erhalten und frei über persönliche Erfahrungen berichten.',
      duration: 'ca. 4–5 Min.',
      points: '8 P.',
      page: 'Seite 3',
    },
    {
      part: 'Teil 3',
      title: data.teil3.title.replace(/^Teil\s*3\s*[–-]\s*/i, '') || 'Etwas planen',
      desc: 'Gemeinsam mit dem Partner / der Partnerin anhand eines Terminkalenders oder Aufgabenblatts etwas planen.',
      duration: 'ca. 5–6 Min.',
      points: '8 P.',
      page: 'Seite 4',
    },
  ];

  return (
    <div className="a4-sheet w-full max-w-[210mm] sm:w-[210mm] sm:h-[297mm] sm:min-h-[297mm] sm:max-h-[297mm] bg-white text-slate-900 shadow-2xl border border-slate-200 px-[14mm] py-[12mm] flex flex-col justify-between box-border overflow-hidden font-sans mx-auto">
      <div>
        {/* Clean Typographic Masthead (No icon, no institute name, no Kandidatenblätter) */}
        <div className="pb-3.5 border-b-[2px] border-slate-900">
          {editable && onUpdateData ? (
            <>
              <input
                type="text"
                value={data.documentTitle}
                onChange={(e) =>
                  onUpdateData((prev) => ({ ...prev, documentTitle: e.target.value }))
                }
                className="w-full text-[20px] font-black tracking-tight text-slate-900 leading-tight bg-transparent border-b border-dashed border-slate-300 focus:border-blue-600 focus:outline-none print:border-transparent"
              />
              <input
                type="text"
                value={data.durationSubtitle}
                onChange={(e) =>
                  onUpdateData((prev) => ({ ...prev, durationSubtitle: e.target.value }))
                }
                className="w-full text-[11px] text-slate-600 mt-1 bg-transparent border-b border-dashed border-slate-300 focus:border-blue-600 focus:outline-none print:border-transparent"
              />
            </>
          ) : (
            <>
              <h1 className="text-[21px] font-black tracking-tight text-slate-900 leading-tight">
                {data.documentTitle}
              </h1>
              <p className="text-[11px] text-slate-600 mt-1">{data.durationSubtitle}</p>
            </>
          )}
        </div>

        {/* Official TEILNEHMERDATEN Candidate Details Box */}
        <div className="mt-5 border-[1.4px] border-slate-900 bg-white">
          <div className="bg-[#0f172a] px-3.5 py-1.5 text-[9.5px] font-bold tracking-wide text-white uppercase">
            TEILNEHMERDATEN &middot; BITTE VOR PRÜFUNGSBEGINN IN DRUCKSCHRIFT AUSFÜLLEN:
          </div>
          <div className="px-3.5 py-2.5 divide-y divide-slate-200 text-[10px]">
            {/* Row 1: Familienname / Nachname | Vorname(n) */}
            <div className="grid grid-cols-2 gap-6 pb-2.5">
              <div>
                <p className="font-bold text-slate-700 leading-tight">Familienname / Nachname:</p>
                <div className="mt-1 h-[19px] border-b border-slate-600 flex items-end">
                  {editable && onUpdateCandidate ? (
                    <input
                      type="text"
                      value={candidateDetails?.lastName || ''}
                      placeholder="Nachname"
                      onChange={(e) => onUpdateCandidate({ lastName: e.target.value })}
                      className="w-full text-[10.5px] font-bold text-slate-900 bg-transparent leading-none pb-0.5 focus:outline-none placeholder:text-slate-300"
                    />
                  ) : (
                    <span className="text-[10.5px] font-bold text-slate-900 leading-none pb-0.5">
                      {candidateDetails?.lastName || ''}
                    </span>
                  )}
                </div>
              </div>
              <div>
                <p className="font-bold text-slate-700 leading-tight">Vorname(n):</p>
                <div className="mt-1 h-[19px] border-b border-slate-600 flex items-end">
                  {editable && onUpdateCandidate ? (
                    <input
                      type="text"
                      value={candidateDetails?.firstName || ''}
                      placeholder="Vorname"
                      onChange={(e) => onUpdateCandidate({ firstName: e.target.value })}
                      className="w-full text-[10.5px] font-bold text-slate-900 bg-transparent leading-none pb-0.5 focus:outline-none placeholder:text-slate-300"
                    />
                  ) : (
                    <span className="text-[10.5px] font-bold text-slate-900 leading-none pb-0.5">
                      {candidateDetails?.firstName || ''}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Row 2: Teilnehmernummer (ID) | Geburtsdatum (TT.MM.JJJJ) */}
            <div className="grid grid-cols-2 gap-6 py-2.5">
              <div>
                <p className="font-bold text-slate-700 leading-tight mb-1.5">
                  Teilnehmernummer (ID):
                </p>
                {editable && onUpdateCandidate ? (
                  <label className="relative inline-flex items-center gap-[3.5px] cursor-text rounded focus-within:ring-2 focus-within:ring-blue-500/40">
                    {renderCharBoxStrip(8, cleanIdChars)}
                    <input
                      type="text"
                      maxLength={8}
                      value={candidateDetails?.candidateId || ''}
                      aria-label="Teilnehmernummer (ID)"
                      onChange={(e) => onUpdateCandidate({ candidateId: e.target.value })}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-text"
                    />
                  </label>
                ) : (
                  <div className="inline-flex items-center gap-[3.5px]">
                    {renderCharBoxStrip(8, cleanIdChars)}
                  </div>
                )}
              </div>
              <div>
                <p className="font-bold text-slate-700 leading-tight mb-1.5">
                  Geburtsdatum (TT.MM.JJJJ):
                </p>
                {editable && onUpdateCandidate ? (
                  <label className="relative inline-flex items-center gap-[3.5px] cursor-text rounded focus-within:ring-2 focus-within:ring-blue-500/40">
                    {renderCharBoxStrip(2, cleanBirthDigits.slice(0, 2))}
                    <span className="font-bold text-slate-900 text-[11.5px] leading-none px-[1px] self-end">
                      .
                    </span>
                    {renderCharBoxStrip(2, cleanBirthDigits.slice(2, 4))}
                    <span className="font-bold text-slate-900 text-[11.5px] leading-none px-[1px] self-end">
                      .
                    </span>
                    {renderCharBoxStrip(4, cleanBirthDigits.slice(4, 8))}
                    <input
                      type="text"
                      maxLength={10}
                      value={candidateDetails?.birthDate || ''}
                      aria-label="Geburtsdatum (TT.MM.JJJJ)"
                      onChange={(e) => onUpdateCandidate({ birthDate: e.target.value })}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-text"
                    />
                  </label>
                ) : (
                  <div className="inline-flex items-center gap-[3.5px]">
                    {renderCharBoxStrip(2, cleanBirthDigits.slice(0, 2))}
                    <span className="font-bold text-slate-900 text-[11.5px] leading-none px-[1px] self-end">
                      .
                    </span>
                    {renderCharBoxStrip(2, cleanBirthDigits.slice(2, 4))}
                    <span className="font-bold text-slate-900 text-[11.5px] leading-none px-[1px] self-end">
                      .
                    </span>
                    {renderCharBoxStrip(4, cleanBirthDigits.slice(4, 8))}
                  </div>
                )}
              </div>
            </div>

            {/* Row 3: Prüfungszentrum / Prüfungsdatum | Unterschrift Teilnehmer/-in */}
            <div className="grid grid-cols-2 gap-6 pt-2.5 pb-1">
              <div>
                <p className="font-bold text-slate-700 leading-tight">
                  Prüfungszentrum / Prüfungsdatum:
                </p>
                <div className="mt-1 h-[19px] border-b border-slate-600 flex items-end">
                  {editable && onUpdateCandidate ? (
                    <input
                      type="text"
                      value={centerAndDate}
                      placeholder="Zentrum · TT.MM.JJJJ"
                      onChange={(e) => {
                        const raw = e.target.value;
                        const sepIdx = raw.indexOf('·');
                        if (sepIdx >= 0) {
                          onUpdateCandidate({
                            examCenter: raw.slice(0, sepIdx).trim(),
                            examDate: raw.slice(sepIdx + 1).trim(),
                          });
                        } else {
                          onUpdateCandidate({ examCenter: raw, examDate: '' });
                        }
                      }}
                      className="w-full text-[10.5px] font-bold text-slate-900 bg-transparent leading-none pb-0.5 focus:outline-none placeholder:text-slate-300"
                    />
                  ) : (
                    <span className="text-[10.5px] font-bold text-slate-900 leading-none pb-0.5">
                      {centerAndDate}
                    </span>
                  )}
                </div>
              </div>
              <div>
                <p className="font-bold text-slate-700 leading-tight">
                  Unterschrift Teilnehmer/-in:
                </p>
                <div className="mt-1 h-[19px] border-b border-slate-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Hinweise für die Teilnehmenden */}
        <div className="mt-5 bg-slate-50 border border-slate-300 px-4 py-3.5 text-[10.5px]">
          <p className="font-bold text-slate-900 text-[11px] mb-1.5">
            Hinweise für die Teilnehmenden:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-800 leading-relaxed">
            {data.hinweise.map((item, idx) => (
              <li key={idx}>
                {editable && onUpdateData ? (
                  <input
                    type="text"
                    value={item}
                    onChange={(e) =>
                      onUpdateData((prev) => {
                        const next = [...prev.hinweise];
                        next[idx] = e.target.value;
                        return { ...prev, hinweise: next };
                      })
                    }
                    className="w-full bg-transparent border-b border-dashed border-slate-300 focus:border-blue-600 focus:outline-none print:border-transparent"
                  />
                ) : (
                  item
                )}
              </li>
            ))}
          </ul>
          {editable && onUpdateData ? (
            <input
              type="text"
              value={data.prohibitedNotice}
              onChange={(e) =>
                onUpdateData((prev) => ({ ...prev, prohibitedNotice: e.target.value }))
              }
              className="w-full mt-2.5 font-bold text-[#b91c1c] bg-transparent border-b border-dashed border-red-200 focus:border-blue-600 focus:outline-none print:border-transparent"
            />
          ) : (
            <p className="mt-2.5 font-bold text-[#b91c1c]">{data.prohibitedNotice}</p>
          )}
        </div>

        {/* Prüfungsübersicht / Aufbau der Prüfung */}
        <div className="mt-5 border border-slate-400 bg-white">
          <div className="bg-[#1e293b] text-white px-3.5 py-2 flex items-center justify-between">
            <h2 className="text-[12px] font-bold tracking-wide uppercase">
              Aufbau der Prüfung &middot; Modul Sprechen (CEFR A2)
            </h2>
            <span className="text-[10px] font-semibold text-slate-200">
              Paarprüfung (2 Teilnehmende)
            </span>
          </div>
          <table className="w-full border-collapse text-[10px]">
            <thead>
              <tr className="bg-[#eef2f6] border-b border-slate-300 text-left text-slate-800">
                <th className="py-2 px-3 font-bold w-[11%]">Teil</th>
                <th className="py-2 px-2.5 font-bold w-[22%]">Aufgabe</th>
                <th className="py-2 px-2.5 font-bold w-[43%]">Kurzbeschreibung</th>
                <th className="py-2 px-2.5 font-bold w-[13%] whitespace-nowrap">Dauer</th>
                <th className="py-2 px-3 font-bold text-right w-[11%]">Bogen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {overviewRows.map((row) => (
                <tr key={row.part} className="bg-white">
                  <td className="py-2.5 px-3 font-extrabold text-slate-900 align-top">
                    {row.part}
                  </td>
                  <td className="py-2.5 px-2.5 font-bold text-slate-900 align-top">
                    {row.title}
                    <span className="block text-[9px] font-semibold text-slate-500 mt-0.5">
                      max. {row.points}
                    </span>
                  </td>
                  <td className="py-2.5 px-2.5 text-slate-700 leading-snug align-top">
                    {row.desc}
                  </td>
                  <td className="py-2.5 px-2.5 font-semibold text-slate-800 whitespace-nowrap align-top">
                    {row.duration}
                  </td>
                  <td className="py-2.5 px-3 font-bold text-slate-800 text-right whitespace-nowrap align-top">
                    {row.page}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="bg-slate-50 border-t border-slate-300 px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-[9.5px] text-slate-700">
            <span>
              <strong className="text-slate-900">Bewertung:</strong> Teil 1 (4 P.) &middot; Teil 2
              (8 P.) &middot; Teil 3 (8 P.) &middot; Aussprache (5 P.) ={' '}
              <strong className="text-slate-900">25 Punkte</strong>
            </span>
            <span className="font-bold text-slate-900">Bestanden ab 15 Punkten (60 %)</span>
          </div>
        </div>

        {/* Instruction Notice Footer Banner */}
        <div className="mt-5 border-[1.4px] border-slate-800 bg-slate-50 px-4 py-2.5 flex items-center gap-3 text-[10px]">
          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center bg-[#1e293b] text-white font-black text-[11px]">
            !
          </span>
          <p className="font-semibold text-slate-900 leading-snug">
            Bitte tragen Sie oben Ihre Teilnehmerdaten ein und blättern Sie erst nach Aufforderung
            durch die Prüfenden zu Teil 1 (Seite 2) um.
          </p>
        </div>
      </div>

      <SheetFooter pageNumber={pageNumber} totalPages={totalPages} />
    </div>
  );
};

export const GoethePage2Teil1Sheet: React.FC<GoetheSheetProps> = ({
  data,
  pageNumber = 2,
  totalPages = 4,
  editable = false,
  onUpdateData,
}) => {
  return (
    <div className="a4-sheet w-full max-w-[210mm] sm:w-[210mm] sm:h-[297mm] sm:min-h-[297mm] sm:max-h-[297mm] bg-white text-slate-900 shadow-2xl border border-slate-200 px-[13mm] py-[11mm] flex flex-col justify-between box-border overflow-hidden font-sans mx-auto">
      <div>
        {/* Teil 1 Banner */}
        <div className="bg-[#1e293b] text-white px-3.5 py-2">
          {editable && onUpdateData ? (
            <input
              type="text"
              value={data.teil1.title}
              onChange={(e) =>
                onUpdateData((prev) => ({
                  ...prev,
                  teil1: { ...prev.teil1, title: e.target.value },
                }))
              }
              className="w-full text-[15px] font-bold bg-transparent text-white border-b border-dashed border-slate-500 focus:outline-none print:border-transparent"
            />
          ) : (
            <h2 className="text-[15px] font-bold tracking-tight">{data.teil1.title}</h2>
          )}
        </div>

        {/* Teil 1 Instruction */}
        {editable && onUpdateData ? (
          <textarea
            value={data.teil1.instruction}
            rows={2}
            onChange={(e) =>
              onUpdateData((prev) => ({
                ...prev,
                teil1: { ...prev.teil1, instruction: e.target.value },
              }))
            }
            className="w-full mt-2.5 text-[10.5px] text-slate-800 leading-relaxed bg-transparent border border-dashed border-slate-300 rounded p-1 focus:border-blue-600 focus:outline-none resize-none print:border-transparent"
          />
        ) : (
          <p className="mt-2.5 text-[10.5px] text-slate-800 leading-relaxed">
            {data.teil1.instruction}
          </p>
        )}

        {/* Kandidat/in A */}
        <div className="mt-5">
          <SectionLabel
            text={data.teil1.kandidatALabel}
            editable={editable}
            onChange={
              onUpdateData
                ? (val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      teil1: { ...prev.teil1, kandidatALabel: val },
                    }))
                : undefined
            }
          />
          <div className="grid grid-cols-2 gap-3.5 mt-1.5">
            {data.teil1.kandidatACards.slice(0, 4).map((word, idx) => (
              <div
                key={`a-${idx}`}
                className="border border-slate-500 bg-white flex flex-col overflow-hidden"
              >
                <div className="bg-[#64748b] text-white px-3 py-1 flex items-center justify-between text-[8.5px] font-bold tracking-wide uppercase">
                  <span>GOETHE-ZERTIFIKAT A2</span>
                  <span>SPRECHEN TEIL 1</span>
                </div>
                <div className="bg-[#eef2f6] border-b border-slate-300 py-1 text-center text-[9.5px] font-bold text-slate-800">
                  Fragen zur Person
                </div>
                <div className="h-[25mm] flex items-center justify-center px-4">
                  {editable && onUpdateData ? (
                    <input
                      type="text"
                      value={word}
                      onChange={(e) =>
                        onUpdateData((prev) => {
                          const next = [...prev.teil1.kandidatACards];
                          next[idx] = e.target.value;
                          return {
                            ...prev,
                            teil1: { ...prev.teil1, kandidatACards: next },
                          };
                        })
                      }
                      className="w-full text-center text-[17px] font-extrabold text-slate-900 bg-transparent border-b border-dashed border-slate-300 focus:border-blue-600 focus:outline-none print:border-transparent"
                    />
                  ) : (
                    <span className="text-[17.5px] font-extrabold text-slate-900 text-center">
                      {word}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Kandidat/in B */}
        <div className="mt-7">
          <SectionLabel
            text={data.teil1.kandidatBLabel}
            editable={editable}
            onChange={
              onUpdateData
                ? (val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      teil1: { ...prev.teil1, kandidatBLabel: val },
                    }))
                : undefined
            }
          />
          <div className="grid grid-cols-2 gap-3.5 mt-1.5">
            {data.teil1.kandidatBCards.slice(0, 4).map((word, idx) => (
              <div
                key={`b-${idx}`}
                className="border border-slate-500 bg-white flex flex-col overflow-hidden"
              >
                <div className="bg-[#64748b] text-white px-3 py-1 flex items-center justify-between text-[8.5px] font-bold tracking-wide uppercase">
                  <span>GOETHE-ZERTIFIKAT A2</span>
                  <span>SPRECHEN TEIL 1</span>
                </div>
                <div className="bg-[#eef2f6] border-b border-slate-300 py-1 text-center text-[9.5px] font-bold text-slate-800">
                  Fragen zur Person
                </div>
                <div className="h-[25mm] flex items-center justify-center px-4">
                  {editable && onUpdateData ? (
                    <input
                      type="text"
                      value={word}
                      onChange={(e) =>
                        onUpdateData((prev) => {
                          const next = [...prev.teil1.kandidatBCards];
                          next[idx] = e.target.value;
                          return {
                            ...prev,
                            teil1: { ...prev.teil1, kandidatBCards: next },
                          };
                        })
                      }
                      className="w-full text-center text-[17px] font-extrabold text-slate-900 bg-transparent border-b border-dashed border-slate-300 focus:border-blue-600 focus:outline-none print:border-transparent"
                    />
                  ) : (
                    <span className="text-[17.5px] font-extrabold text-slate-900 text-center">
                      {word}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <SheetFooter pageNumber={pageNumber} totalPages={totalPages} />
    </div>
  );
};

interface MindMapCardProps {
  label: string;
  question: string;
  branches: [string, string, string, string];
  editable?: boolean;
  onChangeLabel?: (val: string) => void;
  onChangeQuestion?: (val: string) => void;
  onChangeBranch?: (idx: 0 | 1 | 2 | 3, val: string) => void;
}

export const GoetheTeil2MindMapCard: React.FC<MindMapCardProps> = ({
  label,
  question,
  branches,
  editable,
  onChangeLabel,
  onChangeQuestion,
  onChangeBranch,
}) => {
  return (
    <div className="flex flex-col">
      <SectionLabel text={label} editable={editable} onChange={onChangeLabel} />
      <div className="border border-slate-500 bg-white flex flex-col overflow-hidden">
        {/* Top Slate Bar */}
        <div className="bg-[#64748b] text-white px-3 py-1 flex items-center justify-between text-[9px] font-bold tracking-wide uppercase">
          <span>GOETHE-ZERTIFIKAT A2</span>
          <span>SPRECHEN TEIL 2</span>
        </div>
        {/* Subheader */}
        <div className="bg-[#eef2f6] border-b border-slate-300 py-0.5 text-center text-[10px] font-bold text-slate-800">
          von sich erzählen
        </div>

        {/* Compact Mind-Map Area designed so TWO complete maps fit comfortably on ONE A4 Page */}
        <div className="relative h-[86mm] w-full bg-white flex items-center justify-center overflow-hidden">
          {/* Vector Connector Lines */}
          <svg
            viewBox="0 0 600 260"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            {/* Top-left branch */}
            <line x1="205" y1="108" x2="150" y2="62" stroke="#1e293b" strokeWidth="2.2" />
            {/* Top-right branch */}
            <line x1="395" y1="108" x2="450" y2="62" stroke="#1e293b" strokeWidth="2.2" />
            {/* Bottom-left branch */}
            <line x1="205" y1="152" x2="150" y2="198" stroke="#1e293b" strokeWidth="2.2" />
            {/* Bottom-right branch */}
            <line x1="395" y1="152" x2="450" y2="198" stroke="#1e293b" strokeWidth="2.2" />
          </svg>

          {/* Top Left Branch */}
          <div className="absolute top-[16%] left-[4%] w-[24%] text-right pr-1">
            {editable && onChangeBranch ? (
              <input
                type="text"
                value={branches[0]}
                onChange={(e) => onChangeBranch(0, e.target.value)}
                className="w-full text-right text-[12px] font-bold text-slate-900 bg-white/80 border-b border-dashed border-slate-300 focus:border-blue-600 focus:outline-none print:border-transparent"
              />
            ) : (
              <span className="text-[12.5px] font-bold text-slate-900 leading-tight inline-block">
                {branches[0]}
              </span>
            )}
          </div>

          {/* Top Right Branch */}
          <div className="absolute top-[16%] right-[4%] w-[24%] text-left pl-1">
            {editable && onChangeBranch ? (
              <input
                type="text"
                value={branches[1]}
                onChange={(e) => onChangeBranch(1, e.target.value)}
                className="w-full text-left text-[12px] font-bold text-slate-900 bg-white/80 border-b border-dashed border-slate-300 focus:border-blue-600 focus:outline-none print:border-transparent"
              />
            ) : (
              <span className="text-[12.5px] font-bold text-slate-900 leading-tight inline-block">
                {branches[1]}
              </span>
            )}
          </div>

          {/* Center Prompt Box */}
          <div className="relative z-10 w-[56mm] min-h-[16mm] px-3 py-2 bg-white border-[1.5px] border-slate-800 flex items-center justify-center text-center shadow-[0_1px_2px_rgba(15,23,42,0.06)]">
            {editable && onChangeQuestion ? (
              <textarea
                value={question}
                rows={2}
                onChange={(e) => onChangeQuestion(e.target.value)}
                className="w-full text-center text-[11.5px] font-bold text-slate-900 bg-transparent leading-snug resize-none focus:outline-none"
              />
            ) : (
              <p className="text-[12px] font-bold text-slate-900 leading-snug">{question}</p>
            )}
          </div>

          {/* Bottom Left Branch */}
          <div className="absolute bottom-[16%] left-[4%] w-[24%] text-right pr-1">
            {editable && onChangeBranch ? (
              <input
                type="text"
                value={branches[2]}
                onChange={(e) => onChangeBranch(2, e.target.value)}
                className="w-full text-right text-[12px] font-bold text-slate-900 bg-white/80 border-b border-dashed border-slate-300 focus:border-blue-600 focus:outline-none print:border-transparent"
              />
            ) : (
              <span className="text-[12.5px] font-bold text-slate-900 leading-tight inline-block">
                {branches[2]}
              </span>
            )}
          </div>

          {/* Bottom Right Branch */}
          <div className="absolute bottom-[16%] right-[4%] w-[24%] text-left pl-1">
            {editable && onChangeBranch ? (
              <input
                type="text"
                value={branches[3]}
                onChange={(e) => onChangeBranch(3, e.target.value)}
                className="w-full text-left text-[12px] font-bold text-slate-900 bg-white/80 border-b border-dashed border-slate-300 focus:border-blue-600 focus:outline-none print:border-transparent"
              />
            ) : (
              <span className="text-[12.5px] font-bold text-slate-900 leading-tight inline-block">
                {branches[3]}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const GoethePage2Teil2Sheet: React.FC<GoetheSheetProps> = ({
  data,
  pageNumber = 3,
  totalPages = 4,
  editable = false,
  onUpdateData,
}) => {
  return (
    <div className="a4-sheet w-full max-w-[210mm] sm:w-[210mm] sm:h-[297mm] sm:min-h-[297mm] sm:max-h-[297mm] bg-white text-slate-900 shadow-2xl border border-slate-200 px-[13mm] py-[11mm] flex flex-col justify-between box-border overflow-hidden font-sans mx-auto">
      <div>
        {/* Teil 2 Banner */}
        <div className="bg-[#1e293b] text-white px-3.5 py-2">
          {editable && onUpdateData ? (
            <input
              type="text"
              value={data.teil2.title}
              onChange={(e) =>
                onUpdateData((prev) => ({
                  ...prev,
                  teil2: { ...prev.teil2, title: e.target.value },
                }))
              }
              className="w-full text-[15px] font-bold bg-transparent text-white border-b border-dashed border-slate-500 focus:outline-none print:border-transparent"
            />
          ) : (
            <h2 className="text-[15px] font-bold tracking-tight">{data.teil2.title}</h2>
          )}
        </div>

        {/* Instruction */}
        {editable && onUpdateData ? (
          <input
            type="text"
            value={data.teil2.instruction}
            onChange={(e) =>
              onUpdateData((prev) => ({
                ...prev,
                teil2: { ...prev.teil2, instruction: e.target.value },
              }))
            }
            className="w-full mt-2 text-[10.5px] text-slate-800 bg-transparent border-b border-dashed border-slate-300 focus:border-blue-600 focus:outline-none print:border-transparent"
          />
        ) : (
          <p className="mt-2 text-[10.5px] text-slate-800">{data.teil2.instruction}</p>
        )}

        {/* Prüfungsteilnehmer/in A */}
        <div className="mt-4">
          <GoetheTeil2MindMapCard
            label={data.teil2.teilnehmerALabel}
            question={data.teil2.teilnehmerAQuestion}
            branches={data.teil2.teilnehmerABranches}
            editable={editable}
            onChangeLabel={
              onUpdateData
                ? (val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      teil2: { ...prev.teil2, teilnehmerALabel: val },
                    }))
                : undefined
            }
            onChangeQuestion={
              onUpdateData
                ? (val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      teil2: { ...prev.teil2, teilnehmerAQuestion: val },
                    }))
                : undefined
            }
            onChangeBranch={
              onUpdateData
                ? (idx, val) =>
                    onUpdateData((prev) => {
                      const next = [...prev.teil2.teilnehmerABranches] as [
                        string,
                        string,
                        string,
                        string
                      ];
                      next[idx] = val;
                      return {
                        ...prev,
                        teil2: { ...prev.teil2, teilnehmerABranches: next },
                      };
                    })
                : undefined
            }
          />
        </div>

        {/* Prüfungsteilnehmer/in B */}
        <div className="mt-5">
          <GoetheTeil2MindMapCard
            label={data.teil2.teilnehmerBLabel}
            question={data.teil2.teilnehmerBQuestion}
            branches={data.teil2.teilnehmerBBranches}
            editable={editable}
            onChangeLabel={
              onUpdateData
                ? (val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      teil2: { ...prev.teil2, teilnehmerBLabel: val },
                    }))
                : undefined
            }
            onChangeQuestion={
              onUpdateData
                ? (val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      teil2: { ...prev.teil2, teilnehmerBQuestion: val },
                    }))
                : undefined
            }
            onChangeBranch={
              onUpdateData
                ? (idx, val) =>
                    onUpdateData((prev) => {
                      const next = [...prev.teil2.teilnehmerBBranches] as [
                        string,
                        string,
                        string,
                        string
                      ];
                      next[idx] = val;
                      return {
                        ...prev,
                        teil2: { ...prev.teil2, teilnehmerBBranches: next },
                      };
                    })
                : undefined
            }
          />
        </div>
      </div>

      <SheetFooter pageNumber={pageNumber} totalPages={totalPages} />
    </div>
  );
};

export const GoethePage3Teil3Sheet: React.FC<GoetheSheetProps> = ({
  data,
  pageNumber = 4,
  totalPages = 4,
  editable = false,
  onUpdateData,
}) => {
  const renderTable = (
    label: string,
    slots: { zeit: string; termin: string }[],
    onChangeLabel?: (val: string) => void,
    onChangeSlot?: (idx: number, field: 'zeit' | 'termin', val: string) => void,
    secondDayLabel?: string,
    secondSlots?: { zeit: string; termin: string }[],
    firstDayLabel?: string,
    onChangeSecondSlot?: (idx: number, field: 'zeit' | 'termin', val: string) => void
  ) => {
    const isDense = slots.length > 6;
    const isTwoDay = Array.isArray(secondSlots) && secondSlots.length > 0;
    const cellPad = isDense ? 'px-2.5 py-[3.5px]' : isTwoDay ? 'px-2 py-1.5' : 'px-3 py-2.5';
    const headPad = isDense ? 'px-2.5 py-1' : isTwoDay ? 'px-2 py-1.5' : 'px-3 py-2';
    const textCls = isDense ? 'text-[10px]' : isTwoDay ? 'text-[10px]' : 'text-[11px]';

    const renderSingleGrid = (
      gridSlots: { zeit: string; termin: string }[],
      dayTitle?: string,
      changeHandler?: (idx: number, field: 'zeit' | 'termin', val: string) => void
    ) => (
      <div className="w-full">
        {dayTitle && (
          <div className="bg-slate-200 border border-b-0 border-slate-500 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-slate-900">
            {dayTitle}
          </div>
        )}
        <table className={`w-full border-collapse border border-slate-500 ${textCls}`}>
          <thead>
            <tr className="bg-[#334155] text-white">
              <th className={`${isTwoDay ? 'w-[34%]' : 'w-[30%]'} text-left ${headPad} font-bold border-b border-slate-500`}>
                Zeit
              </th>
              <th className={`${isTwoDay ? 'w-[66%]' : 'w-[70%]'} text-left ${headPad} font-bold border-b border-slate-500`}>
                Termin
              </th>
            </tr>
          </thead>
          <tbody>
            {gridSlots.map((slot, idx) => (
              <tr key={idx} className="bg-white">
                <td className={`${cellPad} font-bold text-slate-900 border-t border-r border-slate-400 whitespace-nowrap`}>
                  {editable && changeHandler ? (
                    <input
                      type="text"
                      value={slot.zeit}
                      onChange={(e) => changeHandler(idx, 'zeit', e.target.value)}
                      className="w-full font-bold bg-transparent border-b border-dashed border-slate-300 focus:border-blue-600 focus:outline-none print:border-transparent"
                    />
                  ) : (
                    slot.zeit
                  )}
                </td>
                <td className={`${cellPad} text-slate-800 border-t border-slate-400`}>
                  {editable && changeHandler ? (
                    <input
                      type="text"
                      value={slot.termin}
                      placeholder="frei"
                      onChange={(e) => changeHandler(idx, 'termin', e.target.value)}
                      className="w-full bg-transparent border-b border-dashed border-slate-300 focus:border-blue-600 focus:outline-none placeholder:text-slate-300 print:border-transparent"
                    />
                  ) : (
                    slot.termin
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );

    return (
      <div>
        <SectionLabel text={label} editable={editable} onChange={onChangeLabel} />
        {isTwoDay ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {renderSingleGrid(slots, firstDayLabel || 'Samstag', onChangeSlot)}
            {renderSingleGrid(secondSlots || [], secondDayLabel || 'Sonntag', onChangeSecondSlot)}
          </div>
        ) : (
          renderSingleGrid(slots, undefined, onChangeSlot)
        )}
      </div>
    );
  };

  const renderTaskCard = (
    label: string,
    taskTitle: string,
    bullets: string[],
    onChangeLabel?: (val: string) => void,
    onChangeTaskTitle?: (val: string) => void,
    onChangeBullet?: (idx: number, val: string) => void
  ) => (
    <div>
      <SectionLabel text={label} editable={editable} onChange={onChangeLabel} />
      <div className="border border-slate-500 bg-white overflow-hidden">
        <div className="bg-[#64748b] text-white px-3 py-1 flex items-center justify-between text-[9px] font-bold tracking-wide uppercase">
          <span>GOETHE-ZERTIFIKAT A2</span>
          <span>SPRECHEN TEIL 3</span>
        </div>
        <div className="bg-[#eef2f6] border-b border-slate-300 py-0.5 text-center text-[10px] font-bold text-slate-800">
          etwas planen
        </div>
        <div className="px-6 py-5 min-h-[68mm] flex flex-col items-center justify-center text-center">
          {editable && onChangeTaskTitle ? (
            <input
              type="text"
              value={taskTitle}
              onChange={(e) => onChangeTaskTitle(e.target.value)}
              className="w-full max-w-md text-center text-[14.5px] font-extrabold text-slate-900 mb-3 bg-transparent border-b border-dashed border-slate-300 focus:border-blue-600 focus:outline-none print:border-transparent"
            />
          ) : (
            <h4 className="text-[15px] font-extrabold text-slate-900 mb-3">{taskTitle}</h4>
          )}
          <ul className="space-y-2 text-[12px] text-slate-800 w-full max-w-md">
            {bullets.map((b, bIdx) => (
              <li key={bIdx} className="flex items-center justify-center gap-1.5">
                <span className="font-bold text-slate-900">&bull;</span>
                {editable && onChangeBullet ? (
                  <input
                    type="text"
                    value={b}
                    onChange={(e) => onChangeBullet(bIdx, e.target.value)}
                    className="w-full text-center bg-transparent border-b border-dashed border-slate-300 focus:border-blue-600 focus:outline-none print:border-transparent"
                  />
                ) : (
                  <span>{b}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );

  const hasTaskCards =
    Array.isArray(data.teil3.teilnehmerABullets) &&
    data.teil3.teilnehmerABullets.length > 0 &&
    Array.isArray(data.teil3.teilnehmerBBullets) &&
    data.teil3.teilnehmerBBullets.length > 0;
  const isDenseTable =
    !hasTaskCards && (data.teil3.teilnehmerASlots?.length || 0) > 6;

  return (
    <div className="a4-sheet w-full max-w-[210mm] sm:w-[210mm] sm:h-[297mm] sm:min-h-[297mm] sm:max-h-[297mm] bg-white text-slate-900 shadow-2xl border border-slate-200 px-[13mm] py-[11mm] flex flex-col justify-between box-border overflow-hidden font-sans mx-auto">
      <div>
        {/* Teil 3 Banner */}
        <div className={`bg-[#1e293b] text-white px-3.5 ${isDenseTable ? 'py-2' : 'py-2.5'}`}>
          {editable && onUpdateData ? (
            <input
              type="text"
              value={data.teil3.title}
              onChange={(e) =>
                onUpdateData((prev) => ({
                  ...prev,
                  teil3: { ...prev.teil3, title: e.target.value },
                }))
              }
              className="w-full text-[15px] font-bold bg-transparent text-white border-b border-dashed border-slate-500 focus:outline-none print:border-transparent"
            />
          ) : (
            <h2 className="text-[15px] font-bold tracking-tight">{data.teil3.title}</h2>
          )}
        </div>

        {/* Situation Callout */}
        <div className={`${isDenseTable ? 'mt-2.5 py-1.5 text-[10.5px]' : 'mt-3.5 py-2.5 text-[11px]'} bg-slate-50 border border-slate-300 border-l-[3.5px] border-l-slate-700 px-3.5 leading-relaxed text-slate-900`}>
          {editable && onUpdateData ? (
            <textarea
              value={data.teil3.situation}
              rows={2}
              onChange={(e) =>
                onUpdateData((prev) => ({
                  ...prev,
                  teil3: { ...prev.teil3, situation: e.target.value },
                }))
              }
              className="w-full bg-transparent border-b border-dashed border-slate-300 focus:border-blue-600 focus:outline-none resize-none print:border-transparent"
            />
          ) : (
            <p>
              <span className="font-bold">Situation: </span>
              {data.teil3.situation}
            </p>
          )}
        </div>

        {hasTaskCards ? (
          <>
            {/* Prüfungsteilnehmer/in A Aufgabenblatt */}
            <div className="mt-5">
              {renderTaskCard(
                data.teil3.teilnehmerALabel,
                data.teil3.teilnehmerATaskTitle || '',
                data.teil3.teilnehmerABullets || [],
                onUpdateData
                  ? (val) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        teil3: { ...prev.teil3, teilnehmerALabel: val },
                      }))
                  : undefined,
                onUpdateData
                  ? (val) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        teil3: { ...prev.teil3, teilnehmerATaskTitle: val },
                      }))
                  : undefined,
                onUpdateData
                  ? (bIdx, val) =>
                      onUpdateData((prev) => {
                        const next = [...(prev.teil3.teilnehmerABullets || [])];
                        next[bIdx] = val;
                        return {
                          ...prev,
                          teil3: { ...prev.teil3, teilnehmerABullets: next },
                        };
                      })
                  : undefined
              )}
            </div>

            {/* Prüfungsteilnehmer/in B Aufgabenblatt */}
            <div className="mt-6">
              {renderTaskCard(
                data.teil3.teilnehmerBLabel,
                data.teil3.teilnehmerBTaskTitle || '',
                data.teil3.teilnehmerBBullets || [],
                onUpdateData
                  ? (val) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        teil3: { ...prev.teil3, teilnehmerBLabel: val },
                      }))
                  : undefined,
                onUpdateData
                  ? (val) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        teil3: { ...prev.teil3, teilnehmerBTaskTitle: val },
                      }))
                  : undefined,
                onUpdateData
                  ? (bIdx, val) =>
                      onUpdateData((prev) => {
                        const next = [...(prev.teil3.teilnehmerBBullets || [])];
                        next[bIdx] = val;
                        return {
                          ...prev,
                          teil3: { ...prev.teil3, teilnehmerBBullets: next },
                        };
                      })
                  : undefined
              )}
            </div>
          </>
        ) : (
          <>
            {/* Prüfungsteilnehmer/in A Table */}
            <div className={isDenseTable ? 'mt-3' : 'mt-5'}>
              {renderTable(
                data.teil3.teilnehmerALabel,
                data.teil3.teilnehmerASlots || [],
                onUpdateData
                  ? (val) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        teil3: { ...prev.teil3, teilnehmerALabel: val },
                      }))
                  : undefined,
                onUpdateData
                  ? (idx, field, val) =>
                      onUpdateData((prev) => {
                        const next = (prev.teil3.teilnehmerASlots || []).map((row, rIdx) =>
                          rIdx === idx ? { ...row, [field]: val } : row
                        );
                        return {
                          ...prev,
                          teil3: { ...prev.teil3, teilnehmerASlots: next },
                        };
                      })
                  : undefined,
                data.teil3.teilnehmerASecondDayLabel,
                data.teil3.teilnehmerASecondSlots,
                data.teil3.teilnehmerAFirstDayLabel,
                onUpdateData
                  ? (idx, field, val) =>
                      onUpdateData((prev) => {
                        const next = (prev.teil3.teilnehmerASecondSlots || []).map((row, rIdx) =>
                          rIdx === idx ? { ...row, [field]: val } : row
                        );
                        return {
                          ...prev,
                          teil3: { ...prev.teil3, teilnehmerASecondSlots: next },
                        };
                      })
                  : undefined
              )}
            </div>

            {/* Prüfungsteilnehmer/in B Table */}
            <div className={isDenseTable ? 'mt-3.5' : 'mt-6'}>
              {renderTable(
                data.teil3.teilnehmerBLabel,
                data.teil3.teilnehmerBSlots || [],
                onUpdateData
                  ? (val) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        teil3: { ...prev.teil3, teilnehmerBLabel: val },
                      }))
                  : undefined,
                onUpdateData
                  ? (idx, field, val) =>
                      onUpdateData((prev) => {
                        const next = (prev.teil3.teilnehmerBSlots || []).map((row, rIdx) =>
                          rIdx === idx ? { ...row, [field]: val } : row
                        );
                        return {
                          ...prev,
                          teil3: { ...prev.teil3, teilnehmerBSlots: next },
                        };
                      })
                  : undefined,
                data.teil3.teilnehmerBSecondDayLabel,
                data.teil3.teilnehmerBSecondSlots,
                data.teil3.teilnehmerBFirstDayLabel,
                onUpdateData
                  ? (idx, field, val) =>
                      onUpdateData((prev) => {
                        const next = (prev.teil3.teilnehmerBSecondSlots || []).map((row, rIdx) =>
                          rIdx === idx ? { ...row, [field]: val } : row
                        );
                        return {
                          ...prev,
                          teil3: { ...prev.teil3, teilnehmerBSecondSlots: next },
                        };
                      })
                  : undefined
              )}
            </div>
          </>
        )}
      </div>

      <SheetFooter pageNumber={pageNumber} totalPages={totalPages} />
    </div>
  );
};
