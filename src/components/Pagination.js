// src/components/Pagination.js

import React from 'react'

function Pagination({currentPage, totalPages, onPageChange}) {
  // Determine range of page numbers to show (e.g., current page +/- 2)
  const range = 2
  let startPage = Math.max(1, currentPage - range)
  let endPage = Math.min(totalPages, currentPage + range)

  // If near the start, extend the end range slightly
  if (currentPage <= range) {
    endPage = Math.min(totalPages, endPage + (range - currentPage + 1))
  }
  // If near the end, extend the start range slightly
  if (currentPage + range > totalPages) {
    startPage = Math.max(1, startPage - (currentPage + range - totalPages))
  }

  const pageNumbers = []
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i)
  }

  return (
    <div className="pagination-controls">
      {/* Previous Button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="pagination-button"
      >
        Previous
      </button>

      {/* Render first page and ellipsis if needed */}
      {startPage > 1 && (
        <>
          <button className="pagination-button" onClick={() => onPageChange(1)}>
            1
          </button>
          {startPage > 2 && <span className="pagination-ellipsis">...</span>}
        </>
      )}

      {/* Page Numbers */}
      {pageNumbers.map(number => (
        <button
          key={number}
          onClick={() => onPageChange(number)}
          className={`pagination-button ${
            number === currentPage ? 'active' : ''
          }`}
        >
          {number}
        </button>
      ))}

      {/* Render last page and ellipsis if needed */}
      {endPage < totalPages && (
        <>
          {endPage < totalPages - 1 && (
            <span className="pagination-ellipsis">...</span>
          )}
          <button
            className="pagination-button"
            onClick={() => onPageChange(totalPages)}
          >
            {totalPages}
          </button>
        </>
      )}

      {/* Next Button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="pagination-button"
      >
        Next
      </button>
    </div>
  )
}

export default Pagination
