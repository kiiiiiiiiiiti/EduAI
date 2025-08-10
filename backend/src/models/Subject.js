import mongoose from 'mongoose';

const subjectSchema = new mongoose.Schema({
  // Basic Information
  name: {
    type: String,
    required: [true, 'Subject name is required'],
    trim: true,
    maxlength: [100, 'Subject name cannot exceed 100 characters'],
  },
  slug: {
    type: String,
    required: [true, 'Subject slug is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens'],
  },
  description: {
    type: String,
    required: [true, 'Subject description is required'],
    maxlength: [1000, 'Description cannot exceed 1000 characters'],
  },
  
  // Categorization
  category: {
    type: String,
    required: [true, 'Subject category is required'],
    enum: ['science', 'mathematics', 'language', 'history', 'arts', 'technology', 'business', 'health', 'other'],
  },
  difficulty: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    default: 'beginner',
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true,
  }],
  
  // Content Information
  image: {
    type: String,
    default: '',
  },
  icon: {
    type: String,
    default: '',
  },
  color: {
    type: String,
    default: '#3B82F6',
    match: [/^#[0-9A-F]{6}$/i, 'Color must be a valid hex color'],
  },
  
  // Statistics
  stats: {
    totalTopics: { type: Number, default: 0 },
    totalLessons: { type: Number, default: 0 },
    totalQuizzes: { type: Number, default: 0 },
    totalStudents: { type: Number, default: 0 },
    averageRating: { type: Number, default: 0 },
    totalRatings: { type: Number, default: 0 },
    completionRate: { type: Number, default: 0 },
  },
  
  // Learning Path
  prerequisites: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subject',
  }],
  estimatedDuration: {
    type: Number, // hours
    default: 0,
  },
  learningObjectives: [{
    type: String,
    maxlength: [200, 'Learning objective cannot exceed 200 characters'],
  }],
  
  // Content Structure
  topics: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Topic',
  }],
  
  // Status and Visibility
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft',
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
  isPremium: {
    type: Boolean,
    default: false,
  },
  
  // SEO and Metadata
  metaTitle: {
    type: String,
    maxlength: [60, 'Meta title cannot exceed 60 characters'],
  },
  metaDescription: {
    type: String,
    maxlength: [160, 'Meta description cannot exceed 160 characters'],
  },
  keywords: [String],
  
  // Creator Information
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  
  // Publishing Information
  publishedAt: Date,
  publishedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
}, {
  timestamps: true,
});

// Indexes
subjectSchema.index({ slug: 1 });
subjectSchema.index({ category: 1, difficulty: 1 });
subjectSchema.index({ status: 1, isFeatured: 1 });
subjectSchema.index({ 'stats.totalStudents': -1 });
subjectSchema.index({ 'stats.averageRating': -1 });
subjectSchema.index({ createdAt: -1 });

// Virtual for full title
subjectSchema.virtual('fullTitle').get(function() {
  return `${this.name} (${this.category})`;
});

// Virtual for isPublished
subjectSchema.virtual('isPublished').get(function() {
  return this.status === 'published';
});

// Pre-save middleware to generate slug if not provided
subjectSchema.pre('save', function(next) {
  if (!this.slug) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim('-');
  }
  next();
});

// Instance method to update stats
subjectSchema.methods.updateStats = async function() {
  const Topic = mongoose.model('Topic');
  const Lesson = mongoose.model('Lesson');
  const Quiz = mongoose.model('Quiz');
  
  // Count topics
  this.stats.totalTopics = await Topic.countDocuments({ subject: this._id, status: 'published' });
  
  // Count lessons
  this.stats.totalLessons = await Lesson.countDocuments({ 
    topic: { $in: this.topics }, 
    status: 'published' 
  });
  
  // Count quizzes
  this.stats.totalQuizzes = await Quiz.countDocuments({ 
    topic: { $in: this.topics }, 
    status: 'published' 
  });
  
  return this.save();
};

// Instance method to publish
subjectSchema.methods.publish = function(publishedBy) {
  this.status = 'published';
  this.publishedAt = new Date();
  this.publishedBy = publishedBy;
  return this.save();
};

// Instance method to archive
subjectSchema.methods.archive = function() {
  this.status = 'archived';
  return this.save();
};

// Static method to find published subjects
subjectSchema.statics.findPublished = function() {
  return this.find({ status: 'published' });
};

// Static method to find featured subjects
subjectSchema.statics.findFeatured = function() {
  return this.find({ status: 'published', isFeatured: true });
};

// Static method to find by category
subjectSchema.statics.findByCategory = function(category) {
  return this.find({ category, status: 'published' });
};

// Static method to search subjects
subjectSchema.statics.search = function(query) {
  return this.find({
    $and: [
      { status: 'published' },
      {
        $or: [
          { name: { $regex: query, $options: 'i' } },
          { description: { $regex: query, $options: 'i' } },
          { tags: { $in: [new RegExp(query, 'i')] } },
        ],
      },
    ],
  });
};

const Subject = mongoose.model('Subject', subjectSchema);

export default Subject;
