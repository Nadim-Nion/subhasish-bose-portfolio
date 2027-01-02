import { ArrowUpRight, Download, Expand, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { certificates } from "../data";
import "../styles/Certificates.css";

type Certificate = (typeof certificates)[number];

export const Certificates = () => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [selected, setSelected] = useState<Certificate | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (selected && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [selected]);

  const closePreview = () => {
    dialogRef.current?.close();
    setSelected(null);
  };

  return (
    <section
      id="Certificates"
      aria-labelledby="certificates-heading"
      className="certificate-section"
    >
      <small>04 / Certificates</small>

      <h2 id="certificates-heading">
        Professional <em>credentials</em>
      </h2>

      <div className="certificate-list">
        {certificates.map((certificate) => (
          <article key={certificate.id} className="certificate-card">
            {/* Certificate thumbnail */}

            <button
              type="button"
              className="certificate-thumbnail"
              onClick={() => setSelected(certificate)}
              aria-label={`Preview ${certificate.title}`}
            >
              <img
                src={certificate.image}
                alt={`${certificate.title} certificate awarded to Subhasish Bose`}
                width={2048}
                height={1447}
                loading="lazy"
                decoding="async"
              />

              <span className="certificate-expand">
                <Expand size={20} aria-hidden="true" />
              </span>
            </button>

            {/* Certificate information */}

            <div className="certificate-content">
              <small>{certificate.type}</small>

              <h3>{certificate.title}</h3>

              <p className="certificate-issuer">{certificate.issuer}</p>

              <p className="certificate-description">
                {certificate.description}
              </p>

              <dl className="certificate-details">
                <div>
                  <dt>Grade</dt>
                  <dd>{certificate.grade}</dd>
                </div>

                <div>
                  <dt>Training period</dt>
                  <dd>{certificate.duration}</dd>
                </div>

                <div>
                  <dt>Issued</dt>
                  <dd>{certificate.issuedDate}</dd>
                </div>
              </dl>

              <button
                type="button"
                className="certificate-link"
                onClick={() => setSelected(certificate)}
              >
                View certificate
                <ArrowUpRight size={18} aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Certificate preview modal */}

      <dialog
        ref={dialogRef}
        className="certificate-dialog"
        aria-label="Certificate preview"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closePreview();
          }
        }}
      >
        {selected && (
          <>
            <div className="certificate-dialog-header">
              <div>
                <h3>{selected.title}</h3>
                <p>{selected.issuer}</p>
              </div>

              <div className="certificate-dialog-actions">
                <a
                  href={selected.image}
                  download={`${selected.id}.webp`}
                  aria-label="Download certificate"
                  title="Download certificate"
                >
                  <Download size={20} />
                </a>

                <button
                  type="button"
                  onClick={closePreview}
                  aria-label="Close certificate"
                  title="Close certificate"
                >
                  <X size={22} />
                </button>
              </div>
            </div>

            <img
              src={selected.image}
              alt={`${selected.title} full certificate`}
              className="certificate-full-image"
            />
          </>
        )}
      </dialog>
    </section>
  );
};
