/**
 * Syncs MongoDB Atlas `projects` collection with the 4 new CV projects.
 * Run from your local terminal:
 *   node --env-file=.env scripts/sync-projects.js
 */
import mongoose from 'mongoose'
import { projects } from '../src/data/portfolioData.js'

const MONGODB_URI = process.env.MONGODB_URI
if (!MONGODB_URI) {
  console.error('❌ MONGODB_URI is missing in .env')
  process.exit(1)
}

const ProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    problemSolved: String,
    longDescription: String,
    image: String,
    tags: [String],
    category: { type: String, default: 'Full Stack' },
    liveLink: String,
    githubLink: String,
    featured: { type: Boolean, default: false },
    highlights: [String],
    order: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
)

async function main() {
  await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 10000 })
  const Project = mongoose.models.Project || mongoose.model('Project', ProjectSchema)

  await Project.deleteMany({})
  const docs = projects.map(({ id, ...rest }, index) => ({
    ...rest,
    order: index,
    published: true,
  }))
  const inserted = await Project.insertMany(docs)
  console.log(`✅ Synced ${inserted.length} projects to MongoDB Atlas:`)
  inserted.forEach((p, i) => console.log(`   ${i + 1}. ${p.title} [${p.category}]`))
  await mongoose.disconnect()
}

main().catch((err) => {
  console.error('❌ Sync failed:', err.message)
  process.exit(1)
})
