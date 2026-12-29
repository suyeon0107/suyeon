"use client";

import { useState } from "react";
import {
  SOCIAL_WORKSHEETS,
  type WorksheetItem,
} from "@/lib/worksheetsData";
import {
  FolderOpen,
  FileText,
  Download,
  Eye,
  EyeOff,
  ChevronRight,
  BookOpen,
  Sparkles,
  CheckCircle2,
  X,
  Image as ImageIcon,
  Layers,
} from "lucide-react";

export default function SocialWorksheets() {
  const [selectedUnit, setSelectedUnit] = useState<string>("전체");
  const [previewItem, setPreviewItem] = useState<WorksheetItem | null>(null);
  const [previewTab, setPreviewTab] = useState<"study" | "image">("study");
  const [activeSectionIdx, setActiveSectionIdx] = useState<number>(0);
  const [revealedBlanks, setRevealedBlanks] = useState<Record<string, boolean>>(
    {}
  );
  const [showAllAnswers, setShowAllAnswers] = useState<boolean>(false);

  const units = [
    "전체",
    ...Array.from(new Set(SOCIAL_WORKSHEETS.map((w) => w.unit))),
  ];

  const filteredWorksheets =
    selectedUnit === "전체"
      ? SOCIAL_WORKSHEETS
      : SOCIAL_WORKSHEETS.filter((w) => w.unit === selectedUnit);

  const openPreview = (item: WorksheetItem, initialTab: "study" | "image") => {
    setPreviewItem(item);
    setPreviewTab(initialTab);
    setActiveSectionIdx(0);
    setRevealedBlanks({});
    setShowAllAnswers(false);
  };

  const toggleBlank = (key: string) => {
    setRevealedBlanks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleToggleAllAnswers = () => {
    setShowAllAnswers((prev) => !prev);
    setRevealedBlanks({});
  };

  return (
    <div className="w-full min-h-[calc(100vh-8rem)] bg-[#fffdf8] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* 폴더 경로 브레드크럼 & 히어로 헤더 */}
        <div className="bg-[#ffde59] border-4 border-black shadow-[8px_8px_0px_0px_#000] rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-black text-black">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border-2 border-black shadow-[2px_2px_0px_0px_#000] rounded-lg">
              🏛️ 사회
            </span>
            <ChevronRight className="w-4 h-4 text-black" />
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#7ed957] border-2 border-black shadow-[2px_2px_0px_0px_#000] rounded-lg">
              <FolderOpen className="w-4 h-4 text-black" />
              학습지 폴더
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-4xl font-black text-black tracking-tight">
                📂 사회 학습지 자료실
              </h1>
              <p className="text-sm sm:text-base font-bold text-slate-900">
                수업용 한글 학습지(.hwpx) 원본을 바로 내려받거나, 웹에서 빈칸
                개념 정리를 미리 학습할 수 있어요.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border-3 border-black shadow-[4px_4px_0px_0px_#000] rounded-xl font-black text-sm text-black shrink-0 self-start sm:self-auto">
              <Layers className="w-4 h-4" />
              <span>총 {SOCIAL_WORKSHEETS.length}개 자료</span>
            </div>
          </div>
        </div>

        {/* 단원 필터 탭 */}
        <div className="flex flex-wrap items-center gap-2.5">
          {units.map((unit) => {
            const active = selectedUnit === unit;
            return (
              <button
                key={unit}
                type="button"
                onClick={() => setSelectedUnit(unit)}
                className={`px-4 py-2 border-3 border-black rounded-xl font-black text-sm transition-all cursor-pointer ${
                  active
                    ? "bg-[#5ce1e6] text-black shadow-[4px_4px_0px_0px_#000] translate-x-[-1px] translate-y-[-1px]"
                    : "bg-white text-slate-800 shadow-[2px_2px_0px_0px_#000] hover:bg-[#fff9e6]"
                }`}
              >
                {unit === "전체" ? "📁 전체 학습지" : `📌 ${unit}`}
              </button>
            );
          })}
        </div>

        {/* 학습지 파일 카드 리스트 */}
        <div className="grid grid-cols-1 gap-6">
          {filteredWorksheets.map((item) => (
            <div
              key={item.id}
              className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_#000] rounded-2xl overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* 좌측: 첫 페이지 썸네일 미리보기 */}
                <div className="md:col-span-4 bg-[#f4f1ea] border-b-4 md:border-b-0 md:border-r-4 border-black p-5 flex flex-col items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => openPreview(item, "image")}
                    className="group relative w-full max-w-[220px] aspect-[3/4] bg-white border-3 border-black shadow-[5px_5px_0px_0px_#000] rounded-xl overflow-hidden cursor-pointer hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_#000] transition-all"
                    title="학습지 첫 페이지 크게 보기"
                  >
                    <img
                      src={item.previewImageUrl}
                      alt={`${item.title} 1페이지 미리보기`}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 bg-[#ffde59] border-2 border-black shadow-[3px_3px_0px_0px_#000] rounded-lg text-xs font-black text-black flex items-center gap-1">
                        <ImageIcon className="w-3.5 h-3.5" />
                        크게 보기
                      </span>
                    </div>
                  </button>
                  <span className="text-[11px] font-black text-slate-600">
                    1페이지 미리보기 (클릭하여 확대)
                  </span>
                </div>

                {/* 우측: 자료 정보 및 다운로드/미리보기 액션 */}
                <div className="md:col-span-8 p-6 sm:p-7 flex flex-col justify-between gap-5">
                  <div className="space-y-4">
                    {/* 배지 행 */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-3 py-1 ${item.accentBg} border-2 border-black shadow-[2px_2px_0px_0px_#000] rounded-lg text-xs font-black text-black`}
                      >
                        {item.grade} · {item.unit}
                      </span>
                      <span className="px-3 py-1 bg-[#5ce1e6] border-2 border-black shadow-[2px_2px_0px_0px_#000] rounded-lg text-xs font-black text-black inline-flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5" />
                        {item.fileType} 한글 문서
                      </span>
                      <span className="px-2.5 py-1 bg-slate-100 border-2 border-black rounded-lg text-xs font-extrabold text-slate-800">
                        {item.fileSize}
                      </span>
                    </div>

                    {/* 제목 및 단원 */}
                    <div>
                      <p className="text-xs sm:text-sm font-black text-indigo-700 mb-1">
                        {item.unitTitle}
                      </p>
                      <h2 className="text-xl sm:text-2xl font-black text-black tracking-tight">
                        {item.title}
                      </h2>
                      <p className="mt-2 text-sm font-bold text-slate-700 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* 수록 소단원 태그 */}
                    <div className="space-y-2">
                      <p className="text-xs font-black text-slate-600 uppercase">
                        수록 소단원 구성
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 bg-[#fff9e6] border-2 border-black rounded-lg text-xs font-black text-black"
                          >
                            ✓ {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 액션 버튼 영역 */}
                  <div className="pt-4 border-t-3 border-black flex flex-wrap items-center gap-3">
                    <a
                      href={item.fileUrl}
                      download={item.fileName}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#7ed957] hover:bg-[#6bc946] border-3 border-black shadow-[4px_4px_0px_0px_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[2px_2px_0px_0px_#000] rounded-xl font-black text-sm text-black transition-all"
                    >
                      <Download className="w-4 h-4" />
                      <span>학습지 다운로드 (.hwpx)</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => openPreview(item, "study")}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#ffde59] hover:bg-[#ffd633] border-3 border-black shadow-[4px_4px_0px_0px_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[2px_2px_0px_0px_#000] rounded-xl font-black text-sm text-black transition-all cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>웹에서 개념·빈칸 보기</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 이용 안내 박스 */}
        <div className="bg-white border-3 border-black shadow-[5px_5px_0px_0px_#000] rounded-2xl p-5 flex items-start gap-3">
          <div className="w-10 h-10 bg-[#ff914d] border-2 border-black shadow-[2px_2px_0px_0px_#000] rounded-xl flex items-center justify-center shrink-0 text-lg">
            💡
          </div>
          <div className="text-xs sm:text-sm font-bold text-slate-800 leading-relaxed">
            <p className="font-black text-black mb-0.5">학습지 열기 안내</p>
            <p>
              내려받은 <code className="px-1.5 py-0.5 bg-slate-100 border border-black rounded font-black">.hwpx</code> 파일은
              한컴오피스 한글(한글 뷰어) 또는 폴라리스 오피스에서 인쇄·편집할 수 있습니다.
              스마트폰이나 태블릿에서는{" "}
              <span className="underline decoration-2 decoration-indigo-600">
                웹에서 개념·빈칸 보기
              </span>
              로 바로 복습해 보세요!
            </p>
          </div>
        </div>
      </div>

      {/* 학습지 상세 보기 & 빈칸 학습 모달 */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="w-full max-w-4xl max-h-[90vh] bg-[#fffdf8] border-4 border-black shadow-[10px_10px_0px_0px_#000] rounded-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 모달 상단 바 */}
            <div className="bg-[#ffde59] border-b-4 border-black px-5 py-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-black text-slate-800">
                  📂 사회 &gt; 학습지 · {previewItem.unitTitle}
                </p>
                <h3 className="text-lg sm:text-xl font-black text-black truncate">
                  {previewItem.title}
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={previewItem.fileUrl}
                  download={previewItem.fileName}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#7ed957] border-2 border-black shadow-[3px_3px_0px_0px_#000] rounded-xl text-xs font-black text-black hover:translate-x-[-1px] hover:translate-y-[-1px] transition-transform"
                >
                  <Download className="w-4 h-4" />
                  원본 다운로드
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="w-9 h-9 bg-white border-2 border-black shadow-[3px_3px_0px_0px_#000] rounded-xl flex items-center justify-center cursor-pointer hover:bg-rose-100"
                  aria-label="닫기"
                >
                  <X className="w-5 h-5 text-black" />
                </button>
              </div>
            </div>

            {/* 보기 모드 전환 탭 */}
            <div className="bg-white border-b-3 border-black px-5 py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewTab("study")}
                  className={`px-3.5 py-1.5 border-2 border-black rounded-lg text-xs sm:text-sm font-black cursor-pointer transition-all ${
                    previewTab === "study"
                      ? "bg-[#5ce1e6] shadow-[3px_3px_0px_0px_#000]"
                      : "bg-slate-50 hover:bg-slate-100"
                  }`}
                >
                  📝 핵심 개념 &amp; 빈칸 학습
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewTab("image")}
                  className={`px-3.5 py-1.5 border-2 border-black rounded-lg text-xs sm:text-sm font-black cursor-pointer transition-all ${
                    previewTab === "image"
                      ? "bg-[#ff66c4] shadow-[3px_3px_0px_0px_#000]"
                      : "bg-slate-50 hover:bg-slate-100"
                  }`}
                >
                  🖼️ 1페이지 원본 이미지
                </button>
              </div>

              {previewTab === "study" && (
                <button
                  type="button"
                  onClick={handleToggleAllAnswers}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#ff914d] border-2 border-black shadow-[2px_2px_0px_0px_#000] rounded-lg text-xs font-black text-black cursor-pointer hover:translate-x-[-1px] hover:translate-y-[-1px] transition-transform"
                >
                  {showAllAnswers ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      빈칸 정답 모두 가리기
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      빈칸 정답 모두 보기
                    </>
                  )}
                </button>
              )}
            </div>

            {/* 모달 본문 */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6">
              {previewTab === "image" ? (
                <div className="flex flex-col items-center gap-4">
                  <div className="w-full max-w-2xl bg-white border-3 border-black shadow-[6px_6px_0px_0px_#000] rounded-xl overflow-hidden">
                    <img
                      src={previewItem.previewImageUrl}
                      alt={`${previewItem.title} 1페이지 원본 미리보기`}
                      className="w-full h-auto"
                    />
                  </div>
                  <p className="text-xs font-bold text-slate-600 text-center">
                    전체 페이지(국회 · 행정부와 대통령 · 법원과 헌법 재판소)와
                    형성 평가 문제는 원본 HWPX 파일을 다운로드하여 확인할 수 있습니다.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* 소단원 선택 탭 */}
                  <div className="flex flex-wrap gap-2">
                    {previewItem.sections.map((sec, idx) => (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => setActiveSectionIdx(idx)}
                        className={`px-4 py-2 border-2 border-black rounded-xl text-xs sm:text-sm font-black cursor-pointer transition-all ${
                          activeSectionIdx === idx
                            ? "bg-[#7ed957] text-black shadow-[3px_3px_0px_0px_#000]"
                            : "bg-white text-slate-700 hover:bg-[#fff9e6]"
                        }`}
                      >
                        {sec.code}
                      </button>
                    ))}
                  </div>

                  {/* 선택된 소단원 내용 */}
                  {(() => {
                    const sec = previewItem.sections[activeSectionIdx];
                    if (!sec) return null;
                    return (
                      <div className="space-y-6">
                        <div className="flex items-center justify-between flex-wrap gap-2 bg-[#fff9e6] border-2 border-black rounded-xl px-4 py-2.5">
                          <span className="font-black text-sm sm:text-base text-black">
                            {sec.title}
                          </span>
                          <span className="text-xs font-bold text-slate-700 inline-flex items-center gap-1">
                            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                            노란 빈칸을 클릭하면 정답을 확인할 수 있어요!
                          </span>
                        </div>

                        {/* 개념 정리 */}
                        <div className="space-y-4">
                          {sec.subTopics.map((topic, tIdx) => (
                            <div
                              key={tIdx}
                              className="bg-white border-3 border-black shadow-[4px_4px_0px_0px_#000] rounded-xl p-4 sm:p-5 space-y-3"
                            >
                              <h4 className="font-black text-sm sm:text-base text-black border-b-2 border-black pb-2">
                                {topic.title}
                              </h4>
                              <ul className="space-y-2.5">
                                {topic.bullets.map((bullet, bIdx) => (
                                  <li
                                    key={bIdx}
                                    className="text-xs sm:text-sm font-bold text-slate-800 leading-relaxed flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2"
                                  >
                                    {bullet.heading && (
                                      <span className="inline-block px-2 py-0.5 bg-slate-900 text-white text-[11px] font-black rounded shrink-0 self-start">
                                        {bullet.heading}
                                      </span>
                                    )}
                                    <span>
                                      {bullet.segments.map((seg, sIdx) => {
                                        if (!seg.answer) {
                                          return (
                                            <span key={sIdx}>{seg.text}</span>
                                          );
                                        }
                                        const blankKey = `${sec.id}-${tIdx}-${bIdx}-${sIdx}`;
                                        const isRevealed =
                                          showAllAnswers ||
                                          Boolean(revealedBlanks[blankKey]);
                                        return (
                                          <button
                                            key={sIdx}
                                            type="button"
                                            onClick={() =>
                                              toggleBlank(blankKey)
                                            }
                                            className={`mx-1 px-2.5 py-0.5 border-2 border-black rounded-md font-black text-xs sm:text-sm transition-all cursor-pointer align-baseline ${
                                              isRevealed
                                                ? "bg-[#7ed957] text-black shadow-[2px_2px_0px_0px_#000]"
                                                : "bg-[#ffde59] text-slate-900 shadow-[2px_2px_0px_0px_#000] hover:bg-[#ffd633]"
                                            }`}
                                            title={
                                              isRevealed
                                                ? "클릭하여 가리기"
                                                : "클릭하여 정답 확인"
                                            }
                                          >
                                            {isRevealed
                                              ? seg.answer
                                              : "〔 ? 클릭 〕"}
                                          </button>
                                        );
                                      })}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>

                        {/* 용어 쏙쏙 */}
                        <div className="bg-[#e8faff] border-3 border-black shadow-[4px_4px_0px_0px_#000] rounded-xl p-4 sm:p-5 space-y-3">
                          <h4 className="font-black text-sm sm:text-base text-black">
                            ✦ 용어 쏙쏙
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {sec.glossary.map((g) => (
                              <div
                                key={g.term}
                                className="bg-white border-2 border-black rounded-lg p-3"
                              >
                                <p className="font-black text-xs sm:text-sm text-indigo-700 mb-1">
                                  ✦ {g.term}
                                </p>
                                <p className="text-xs font-bold text-slate-700 leading-snug">
                                  {g.definition}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* 원본 파일 수록 활동 */}
                        <div className="bg-white border-3 border-black shadow-[4px_4px_0px_0px_#000] rounded-xl p-4 sm:p-5 space-y-2.5">
                          <h4 className="font-black text-sm text-black">
                            📋 원본 HWPX 수록 활동 &amp; 평가
                          </h4>
                          <ul className="space-y-1.5">
                            {sec.activities.map((act) => (
                              <li
                                key={act}
                                className="flex items-start gap-2 text-xs sm:text-sm font-bold text-slate-800"
                              >
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                <span>{act}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>

            {/* 모바일 하단 다운로드 바 */}
            <div className="sm:hidden bg-white border-t-3 border-black p-3">
              <a
                href={previewItem.fileUrl}
                download={previewItem.fileName}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#7ed957] border-2 border-black shadow-[3px_3px_0px_0px_#000] rounded-xl font-black text-sm text-black"
              >
                <Download className="w-4 h-4" />
                <span>{previewItem.fileName} 다운로드</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
