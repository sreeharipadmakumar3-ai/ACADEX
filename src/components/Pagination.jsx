
const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;

  // Smart window pagination
  const getPages = () => {
    const pages = [];
    const delta = 2;

    const start = Math.max(
      1,
      currentPage - delta
    );

    const end = Math.min(
      totalPages,
      currentPage + delta
    );

    if (start > 1) pages.push(1);
    if (start > 2) pages.push("...");

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < totalPages - 1)
      pages.push("...");

    if (end < totalPages)
      pages.push(totalPages);

    return pages;
  };

  const pages = getPages();

  return (
    <div style={styles.wrapper}>
      {/* INFO */}
      <div style={styles.info}>
        <span style={styles.page}>
          {currentPage}
        </span>

        <span style={styles.total}>
          / {totalPages}
        </span>
      </div>

      {/* CONTROLS */}
      <div style={styles.controls}>
        <button
          onClick={() =>
            onPageChange(currentPage - 1)
          }
          disabled={currentPage === 1}
          style={{
            ...styles.navBtn,
            ...(currentPage === 1
              ? styles.disabled
              : {}),
          }}
        >
          ←
        </button>

        {pages.map((page, idx) =>
          page === "..." ? (
            <span key={idx} style={styles.dots}>
              •••
            </span>
          ) : (
            <button
              key={page}
              onClick={() =>
                onPageChange(page)
              }
              style={{
                ...styles.pageBtn,
                ...(currentPage === page
                  ? styles.active
                  : {}),
              }}
            >
              {page}
            </button>
          )
        )}

        <button
          onClick={() =>
            onPageChange(currentPage + 1)
          }
          disabled={
            currentPage === totalPages
          }
          style={{
            ...styles.navBtn,
            ...(currentPage === totalPages
              ? styles.disabled
              : {}),
          }}
        >
          →
        </button>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    marginTop: "24px",
    padding: "14px 18px",
    borderRadius: "20px",
    background: "#0f172a",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    border:
      "1px solid rgba(255,255,255,0.06)",
  },

  info: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
  },

  page: {
    fontSize: "22px",
    fontWeight: "800",
    color: "#fff",
  },

  total: {
    fontSize: "13px",
    color: "rgba(255,255,255,0.45)",
    marginTop: "6px",
  },

  controls: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },

  navBtn: {
    width: "40px",
    height: "40px",
    border: "none",
    borderRadius: "14px",
    background: "rgba(255,255,255,0.08)",
    color: "#fff",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: "700",
    transition: "0.2s",
  },

  pageBtn: {
    minWidth: "40px",
    height: "40px",
    border: "none",
    borderRadius: "14px",
    background: "transparent",
    color: "rgba(255,255,255,0.65)",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "700",
    transition: "0.2s",
  },

  active: {
    background:
      "linear-gradient(135deg,#8b5cf6,#ec4899)",
    color: "#fff",
    boxShadow:
      "0 8px 20px rgba(139,92,246,0.35)",
  },

  disabled: {
    opacity: 0.35,
    cursor: "not-allowed",
  },

  dots: {
    color: "rgba(255,255,255,0.4)",
    fontSize: "12px",
    padding: "0 2px",
  },
};

export default Pagination;