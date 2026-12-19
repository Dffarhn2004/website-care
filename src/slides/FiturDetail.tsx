import { useState } from 'react'
import { Box, Kick, T, Title } from '../ui'

// Source: validated Phase 1 dataset manifest, run 50282221888.
// Display groups are presentation-only. All 39 original predictor fields are preserved.
type Feature = [number, string, string]
type Group = { title: string; tag: string; rows: Feature[]; caption: string; semantic?: boolean }
type Page = { title: string; emphasis: string; subtitle: string; count: number; groups: Group[]; take: string }

const PAGES: Page[] = [
  {
    "title": "Karakteristik teks",
    "emphasis": "",
    "subtitle": "Apa yang dapat diukur langsung dari instruksi dan deskripsi alat?",
    "count": 13,
    "groups": [
      {
        "title": "Panjang instruksi",
        "tag": "01",
        "caption": "Ukuran teks dan kebutuhan encoder.",
        "rows": [
          [
            1,
            "Jumlah karakter",
            "instruction_character_count"
          ],
          [
            2,
            "Jumlah kata",
            "instruction_word_count"
          ],
          [
            3,
            "Token isi instruksi (E5)",
            "instruction_encoder_content_token_count"
          ],
          [
            4,
            "Token instruksi + prefix",
            "instruction_encoder_input_token_count"
          ],
          [
            5,
            "Jumlah chunk instruksi",
            "instruction_encoder_chunk_count"
          ]
        ]
      },
      {
        "title": "Bentuk instruksi",
        "tag": "02",
        "caption": "Struktur bahasa dan pola permintaan.",
        "rows": [
          [
            6,
            "Jumlah kalimat",
            "instruction_sentence_count"
          ],
          [
            7,
            "Jumlah nilai numerik",
            "instruction_numeric_value_count"
          ],
          [
            8,
            "Jumlah tanda tanya",
            "instruction_question_mark_count"
          ],
          [
            9,
            "Keragaman kosakata",
            "instruction_lexical_diversity"
          ],
          [
            10,
            "Bahasa instruksi",
            "instruction_language"
          ]
        ]
      },
      {
        "title": "Deskripsi alat",
        "tag": "03",
        "caption": "Panjang informasi alat yang diberikan kepada model.",
        "rows": [
          [
            23,
            "Total karakter deskripsi",
            "total_tool_description_character_count"
          ],
          [
            24,
            "Token isi deskripsi (E5)",
            "tool_description_content_token_count"
          ],
          [
            25,
            "Token deskripsi + prefix",
            "tool_description_encoder_token_count"
          ]
        ]
      }
    ],
    "take": "Token E5 digunakan untuk ekstraksi fitur; bukan jumlah token tagihan Luna atau Astra."
  },
  {
    "title": "Kompleksitas alat",
    "emphasis": "",
    "subtitle": "Berapa banyak alat dan parameter yang harus dipahami model?",
    "count": 12,
    "groups": [
      {
        "title": "Alat & parameter",
        "tag": "04",
        "caption": "Banyaknya pilihan dan argumen tingkat atas.",
        "rows": [
          [
            11,
            "Jumlah alat tersedia",
            "available_tool_count"
          ],
          [
            12,
            "Total parameter tingkat atas",
            "total_top_level_parameter_count"
          ],
          [
            13,
            "Parameter wajib tingkat atas",
            "required_top_level_parameter_count"
          ],
          [
            14,
            "Parameter maksimum per alat",
            "max_parameters_per_tool"
          ],
          [
            15,
            "Jumlah tipe parameter unik",
            "unique_top_level_parameter_type_count"
          ]
        ]
      },
      {
        "title": "Tipe skalar",
        "tag": "05",
        "caption": "String, integer, number, dan boolean.",
        "rows": [
          [
            18,
            "Jumlah parameter string",
            "top_level_string_parameter_count"
          ],
          [
            19,
            "Jumlah parameter integer",
            "top_level_integer_parameter_count"
          ],
          [
            20,
            "Jumlah parameter number",
            "top_level_number_parameter_count"
          ],
          [
            21,
            "Jumlah parameter boolean",
            "top_level_boolean_parameter_count"
          ]
        ]
      },
      {
        "title": "Tipe kompleks & lain",
        "tag": "06",
        "caption": "Array, object, dan tipe lain atau tak dikenal.",
        "rows": [
          [
            16,
            "Jumlah parameter array",
            "top_level_array_parameter_count"
          ],
          [
            17,
            "Jumlah parameter object",
            "top_level_object_parameter_count"
          ],
          [
            22,
            "Jumlah parameter lain",
            "top_level_other_parameter_count"
          ]
        ]
      }
    ],
    "take": "Semua dihitung dari fungsi yang tersedia, bukan dari fungsi yang benar dalam ground truth."
  },
  {
    "title": "Skema dan",
    "emphasis": "makna tugas",
    "subtitle": "Seberapa kompleks skema, dan seberapa relevan alat terhadap instruksi?",
    "count": 14,
    "groups": [
      {
        "title": "Struktur skema",
        "tag": "07",
        "caption": "Kedalaman, struktur bersarang, dan enumerasi.",
        "rows": [
          [
            26,
            "Kedalaman skema maksimum",
            "max_schema_nesting_depth"
          ],
          [
            27,
            "Jumlah node skema",
            "schema_node_count"
          ],
          [
            28,
            "Jumlah properti bersarang",
            "nested_schema_property_count"
          ],
          [
            29,
            "Jumlah definisi enum",
            "schema_enum_definition_count"
          ]
        ]
      },
      {
        "title": "Ukuran skema",
        "tag": "08",
        "caption": "Panjang schema dan kebutuhan token encoder.",
        "rows": [
          [
            30,
            "Karakter skema terserialisasi",
            "tool_schema_character_count"
          ],
          [
            31,
            "Token isi skema (E5)",
            "tool_schema_encoder_content_token_count"
          ],
          [
            32,
            "Token skema + prefix",
            "tool_schema_encoder_input_token_count"
          ],
          [
            33,
            "Token maksimum satu alat",
            "max_tool_encoder_input_token_count"
          ],
          [
            34,
            "Total chunk alat",
            "tool_encoder_chunk_count"
          ]
        ]
      },
      {
        "title": "Semantik E5",
        "tag": "09",
        "caption": "Dua vektor 384 dimensi dan tiga statistik cosine similarity.",
        "semantic": true,
        "rows": [
          [
            35,
            "Embedding instruksi",
            "instruction_embedding"
          ],
          [
            36,
            "Embedding gabungan alat",
            "tool_embedding"
          ],
          [
            37,
            "Rata-rata kemiripan",
            "mean_instruction_tool_similarity"
          ],
          [
            38,
            "Kemiripan tertinggi",
            "max_instruction_tool_similarity"
          ],
          [
            39,
            "Simpangan baku kemiripan",
            "std_instruction_tool_similarity"
          ]
        ]
      }
    ],
    "take": "Tanpa alat: vektor alat nol dan skor kemiripan NA. Satu fitur konstan dikeluarkan dari X."
  }
]

function FeaturePanel({ group, x, technical }: { group: Group; x: number; technical: boolean }) {
  const accent = group.semantic ? 'var(--astra)' : 'var(--luna)'
  const tint = group.semantic ? '#FFF6DA' : '#F0F5FF'
  return (
    <Box x={x} y={220} w={448} h={516} style={{ borderRadius: 22, background: '#fff', border: '2px solid var(--line)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '19px 22px 17px', background: tint, borderBottom: '1px solid var(--line)', minHeight: 92 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <span style={{ color: accent, fontSize: 19, fontWeight: 700, letterSpacing: '.06em' }}>{group.semantic ? 'SEMANTIK' : 'STRUKTURAL'}</span>
          <span style={{ fontSize: 20, fontWeight: 700, color: accent }}>{group.rows.length} fitur</span>
        </div>
        <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.16, marginTop: 8 }}>{group.title}</div>
      </div>
      <div style={{ padding: '12px 22px 0', flex: 1 }}>
        {group.rows.map(([n, label, key], i) => (
          <div key={key} title={key} style={{ display: 'flex', alignItems: technical ? 'flex-start' : 'center', minHeight: 60, height: technical ? 68 : 61, gap: 12, padding: technical ? '7px 0' : '9px 0', borderTop: i ? '1px solid var(--line)' : 'none' }}>
            <span aria-hidden="true" style={{ flex: '0 0 8px', width: 8, height: 8, borderRadius: '50%', background: accent, marginTop: technical ? 8 : 0 }} />
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontSize: technical ? 22 : 27, fontWeight: 600, lineHeight: 1.18 }}>{label}</div>
              {technical && <div className="mono" style={{ fontSize: 15, color: 'var(--ink2)', marginTop: 3, lineHeight: 1.16, overflowWrap: 'anywhere' }}>{String(n).padStart(2, '0')} · {key}</div>}
            </div>
          </div>
        ))}
      </div>
      <div style={{ margin: '0 20px 19px', paddingTop: 12, borderTop: '1px solid var(--line)', fontSize: 20, lineHeight: 1.28, color: 'var(--ink2)', minHeight: 64 }}>{group.caption}</div>
    </Box>
  )
}

function FeatureDetail({ part }: { part: number }) {
  const [technical, setTechnical] = useState(false)
  const page = PAGES[part]
  return (
    <div className="s">
      <Kick>3 · PENELITIAN · RINCIAN FITUR {part + 1}/3</Kick>
      <Title>{page.title}{page.emphasis && <> <em>{page.emphasis}</em></>}</Title>
      <T x={96} y={161} w={1085} size={27} color="var(--ink2)">{page.subtitle}</T>
      <Box x={1240} y={102} w={264} h={46} style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', color: 'var(--luna)', fontSize: 23, fontWeight: 700 }}>
        {page.count} dari 39 fitur
      </Box>
      <button type="button" aria-pressed={technical} onClick={() => setTechnical(v => !v)} onKeyDown={e => { if (e.key === ' ') e.stopPropagation() }} className="a" style={{ left: 1240, top: 156, width: 264, height: 44, border: '2px solid var(--line)', borderRadius: 24, background: technical ? '#DDE8FF' : '#fff', color: 'var(--ink2)', fontSize: 19, fontWeight: 600, cursor: 'pointer' }}>
        {technical ? 'Sembunyikan nama kolom' : 'Lihat nama kolom'}
      </button>
      {page.groups.map((group, i) => <FeaturePanel key={group.tag} x={96 + i * 480} group={group} technical={technical} />)}
      <Box x={96} y={758} w={1408} h={70} style={{ background: 'var(--soft)', borderRadius: 16, display: 'flex', alignItems: 'center', gap: 18, padding: '0 24px', color: 'var(--ink2)', fontSize: 22, lineHeight: 1.25 }}>
        <span style={{ color: 'var(--luna)', fontWeight: 700, flexShrink: 0 }}>Catatan</span>
        <span>{page.take}</span>
      </Box>
      <T x={96} y={848} w={1320} size={17} color="var(--mute)">Sumber: manifest dataset X Phase 1 · 18 Desember 2026 · 3.641 × 39 kolom</T>
    </div>
  )
}

export function FiturTextual() { return <FeatureDetail part={0} /> }
export function FiturTools() { return <FeatureDetail part={1} /> }
export function FiturSchemaSemantic() { return <FeatureDetail part={2} /> }
