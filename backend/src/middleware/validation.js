import { validationResult } from 'express-validator';

// Middleware to check for validation errors
export const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map(error => error.msg);
    
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errorMessages,
      code: 'VALIDATION_ERROR'
    });
  }
  
  next();
};

// Custom validation for ObjectId
export const validateObjectId = (value) => {
  const mongoose = require('mongoose');
  return mongoose.Types.ObjectId.isValid(value);
};

// Custom validation for pagination
export const validatePagination = (req, res, next) => {
  const { page = 1, limit = 10 } = req.query;
  
  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  
  if (pageNum < 1 || limitNum < 1 || limitNum > 100) {
    return res.status(400).json({
      success: false,
      message: 'Invalid pagination parameters',
      code: 'INVALID_PAGINATION'
    });
  }
  
  req.pagination = {
    page: pageNum,
    limit: limitNum,
    skip: (pageNum - 1) * limitNum
  };
  
  next();
};

// Custom validation for sorting
export const validateSorting = (allowedFields) => {
  return (req, res, next) => {
    const { sortBy = 'createdAt', sortOrder = 'desc' } = req.query;
    
    if (!allowedFields.includes(sortBy)) {
      return res.status(400).json({
        success: false,
        message: `Invalid sort field. Allowed fields: ${allowedFields.join(', ')}`,
        code: 'INVALID_SORT_FIELD'
      });
    }
    
    if (!['asc', 'desc'].includes(sortOrder)) {
      return res.status(400).json({
        success: false,
        message: 'Sort order must be "asc" or "desc"',
        code: 'INVALID_SORT_ORDER'
      });
    }
    
    req.sorting = {
      sortBy,
      sortOrder: sortOrder === 'asc' ? 1 : -1
    };
    
    next();
  };
};

// Custom validation for date range
export const validateDateRange = (req, res, next) => {
  const { startDate, endDate } = req.query;
  
  if (startDate && endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return res.status(400).json({
        success: false,
        message: 'Invalid date format. Use ISO 8601 format (YYYY-MM-DD)',
        code: 'INVALID_DATE_FORMAT'
      });
    }
    
    if (start > end) {
      return res.status(400).json({
        success: false,
        message: 'Start date must be before end date',
        code: 'INVALID_DATE_RANGE'
      });
    }
    
    req.dateRange = { startDate: start, endDate: end };
  }
  
  next();
};

// Custom validation for file upload
export const validateFileUpload = (allowedTypes, maxSize) => {
  return (req, res, next) => {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'File is required',
        code: 'FILE_REQUIRED'
      });
    }
    
    if (!allowedTypes.includes(req.file.mimetype)) {
      return res.status(400).json({
        success: false,
        message: `Invalid file type. Allowed types: ${allowedTypes.join(', ')}`,
        code: 'INVALID_FILE_TYPE'
      });
    }
    
    if (req.file.size > maxSize) {
      return res.status(400).json({
        success: false,
        message: `File size too large. Maximum size: ${maxSize / 1024 / 1024}MB`,
        code: 'FILE_TOO_LARGE'
      });
    }
    
    next();
  };
};

// Custom validation for search query
export const validateSearchQuery = (req, res, next) => {
  const { q } = req.query;
  
  if (q && q.trim().length < 2) {
    return res.status(400).json({
      success: false,
      message: 'Search query must be at least 2 characters long',
      code: 'INVALID_SEARCH_QUERY'
    });
  }
  
  if (q && q.trim().length > 100) {
    return res.status(400).json({
      success: false,
      message: 'Search query cannot exceed 100 characters',
      code: 'SEARCH_QUERY_TOO_LONG'
    });
  }
  
  next();
};

// Custom validation for filters
export const validateFilters = (allowedFilters) => {
  return (req, res, next) => {
    const filters = req.query;
    const invalidFilters = Object.keys(filters).filter(
      key => !allowedFilters.includes(key) && key !== 'page' && key !== 'limit' && key !== 'sortBy' && key !== 'sortOrder' && key !== 'q'
    );
    
    if (invalidFilters.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Invalid filters: ${invalidFilters.join(', ')}. Allowed filters: ${allowedFilters.join(', ')}`,
        code: 'INVALID_FILTERS'
      });
    }
    
    next();
  };
};
