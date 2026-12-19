import { Box, Kick, T, Title } from '../ui'

// Source: Phase 1 dataset_manifest.json, GitHub Actions run 50282221888.
// Numbering is the exact order of predictive_feature_columns; metadata excluded.
type Feature = [number, string, string]
type Group = { title: string; rows: Feature[] }
const GROUPS: Group[] = [
  {
    "title": "Instruksi · 7 fitur",
    "rows": [
      [
        1,
        "Jumlah karakter instruksi",
        "instruction_character_count"
      ],
      [
        2,
        "Jumlah kata instruksi",
        "instruction_word_count"
      ],
      [
        3,
        "Token isi instruksi (E5)",
        "instruction_encoder_content_token_count"
      ],
      [
        4,
        "Token masukan instruksi + prefix (E5)",
        "instruction_encoder_input_token_count"
      ],
      [
        5,
        "Jumlah potongan token instruksi",
        "instruction_encoder_chunk_count"
      ],
      [
        6,
        "Jumlah kalimat",
        "instruction_sentence_count"
      ],
      [
        7,
        "Jumlah nilai numerik",
        "instruction_numeric_value_count"
      ]
    ]
  },
  {
    "title": "Instruksi lanjutan & deskripsi alat · 6 fitur",
    "rows": [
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
        "Bahasa instruksi (deteksi heuristik)",
        "instruction_language"
      ],
      [
        23,
        "Total karakter deskripsi alat",
        "total_tool_description_character_count"
      ],
      [
        24,
        "Token isi deskripsi alat (E5)",
        "tool_description_content_token_count"
      ],
      [
        25,
        "Token deskripsi + prefix (E5)",
        "tool_description_encoder_token_count"
      ]
    ]
  },
  {
    "title": "Ketersediaan dan jumlah parameter · 5 fitur",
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
    "title": "Tipe parameter tingkat atas · 7 fitur",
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
      ],
      [
        22,
        "Jumlah parameter lain / tak dikenal",
        "top_level_other_parameter_count"
      ]
    ]
  },
  {
    "title": "Struktur skema · 9 fitur",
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
      ],
      [
        30,
        "Karakter skema terserialisasi",
        "tool_schema_character_count"
      ],
      [
        31,
        "Token isi skema alat (E5)",
        "tool_schema_encoder_content_token_count"
      ],
      [
        32,
        "Token skema + prefix (E5)",
        "tool_schema_encoder_input_token_count"
      ],
      [
        33,
        "Token masukan maksimum satu alat",
        "max_tool_encoder_input_token_count"
      ],
      [
        34,
        "Total potongan token alat",
        "tool_encoder_chunk_count"
      ]
    ]
  },
  {
    "title": "Semantik E5 · 5 fitur",
    "rows": [
      [
        35,
        "Vektor instruksi (384 dimensi)",
        "instruction_embedding"
      ],
      [
        36,
        "Vektor gabungan alat (384 dimensi)",
        "tool_embedding"
      ],
      [
        37,
        "Rata-rata kemiripan instruksi–alat",
        "mean_instruction_tool_similarity"
      ],
      [
        38,
        "Kemiripan instruksi–alat tertinggi",
        "max_instruction_tool_similarity"
      ],
      [
        39,
        "Simpangan baku kemiripan",
        "std_instruction_tool_similarity"
      ]
    ]
  }
]

function FeaturePanel({ group, x, semantic = false }: { group: Group; x: number; semantic?: boolean }) {
  const accent = semantic ? 'var(--astra)' : 'var(--luna)'
  const rh = group.rows.length > 7 ? 57 : 72
  return (
    <Box x={x} y={205} w={688} h={592} style={{ borderRadius: 20, background: semantic ? '#FFF6DA' : '#EEF4FF', borderTop: '6px solid ' + accent, padding: '18px 22px' }}>
      <div style={{ fontSize: 24, fontWeight: 700, color: accent, marginBottom: 12 }}>{group.title}</div>
      {group.rows.map(([n, label, key], i) => (
        <div key={key} style={{ display: 'flex', alignItems: 'center', height: rh, gap: 14, borderTop: i ? '1px solid var(--line)' : 'none' }}>
          <span style={{ width: 36, flexShrink: 0, fontSize: 19, color: accent, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{String(n).padStart(2, '0')}</span>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: group.rows.length > 7 ? 22 : 25, fontWeight: 600, lineHeight: 1.12 }}>{label}</div>
            <div className="mono" style={{ fontSize: 18, color: 'var(--ink2)', marginTop: 3, lineHeight: 1.18 }}>{key}</div>
          </div>
        </div>
      ))}
      {semantic && <div style={{ marginTop: 16, padding: '12px 16px', background: '#fff', borderRadius: 12, fontSize: 21, lineHeight: 1.32 }}>
        Tanpa alat: vektor alat nol, tiga skor kemiripan NA. Kemiripan dihitung dengan cosine similarity.
      </div>}
    </Box>
  )
}

function FeatureDetail({ part, title, emphasis, subtitle, footer }: { part: number; title: string; emphasis: string; subtitle: string; footer: string }) {
  return (
    <div className="s">
      <Kick>3 · PENELITIAN · FITUR {part + 1}/3</Kick>
      <Title>{title} <em>{emphasis}</em></Title>
      <T x={96} y={158} w={1408} size={24} color="var(--ink2)">{subtitle}</T>
      <FeaturePanel x={96} group={GROUPS[part * 2]} />
      <FeaturePanel x={816} group={GROUPS[part * 2 + 1]} semantic={part === 2} />
      <T x={96} y={815} w={1360} size={21} color="var(--ink2)">{footer}</T>
      <T x={96} y={849} w={1360} size={17} color="var(--mute)">Sumber: manifest dataset X Phase 1 · 18 Desember 2026 · 3.641 × 39 kolom</T>
    </div>
  )
}

export function FiturTextual() {
  return <FeatureDetail part={0} title="Fitur teks:" emphasis="instruksi dan deskripsi alat" subtitle="13 kolom · ukuran, bentuk, bahasa, dan panjang teks deskripsi alat" footer="Hitungan token memakai tokenizer E5; bukan token tagihan model Luna/Astra." />
}

export function FiturTools() {
  return <FeatureDetail part={1} title="Fitur alat:" emphasis="jumlah dan tipe parameter" subtitle="12 kolom · hanya dari fungsi yang tersedia sebelum eksekusi, bukan fungsi yang benar dalam ground truth" footer="Parameter tingkat atas dihitung langsung dari properties; alias opsional, rata-rata, dan rasio wajib tidak masuk X." />
}

export function FiturSchemaSemantic() {
  return <FeatureDetail part={2} title="Fitur skema" emphasis="dan semantik" subtitle="14 kolom · 9 struktural + 5 semantik; encoder intfloat/multilingual-e5-small" footer="schema_composition_count dikeluarkan karena konstan. 34 struktural + 5 semantik = 39 kolom X." />
}
