const User = require('../models/User');
const Author = require('../models/Author');
const Category = require('../models/Category');
const Tag = require('../models/Tag');
const Post = require('../models/Post');
const ExternalNews = require('../models/ExternalNews');
const ActivityLog = require('../models/ActivityLog');
const { AGENTIC_ARTICLE_CONTENT } = require('./agenticArticleContent');

const seedDatabase = async () => {
  try {
    console.log('[Seed] Beginning TechPulse database population...');

    // 1. Seed Admin User
    const adminEmail = process.env.DEFAULT_ADMIN_EMAIL || 'admin@techpulse.io';
    let admin = await User.findOne({ email: adminEmail });
    if (!admin) {
      admin = await User.create({
        name: process.env.DEFAULT_ADMIN_NAME || 'Executive Editorial Director',
        email: adminEmail,
        password: process.env.DEFAULT_ADMIN_PASSWORD || 'AdminPassword123!',
        role: 'admin',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5kJOOywsCEAfNASX2Y64jL-LvptSxw9nZfXB2ct1N84Whtyh5jgbe-Q-RsHkJb5wGZCTb6b5J5Mmf_cfXdfOPtWNS0bJeMHjP-aE6_ddTJIOHwO07mtKFE6lliozhdGalR-7PPy_ympfeFlNELTi_QmGzHVLBPqeX7pbbn_gvGJBKqpAUgBEgqw74b05pkfDbHNzkE6WaYX758V-eYcxUd8R7MHFZvg0_3MZnkgw'
      });
      console.log(`[Seed] Created admin account: ${adminEmail}`);
    }

    // 2. Seed Categories
    const categoriesData = [
      {
        name: 'Artificial Intelligence',
        slug: 'artificial-intelligence',
        description: 'Enterprise agentic AI architectures, multi-agent workflow orchestration, foundation model governance, and autonomous operational systems.',
        icon: 'psychology',
        color: 'secondary',
        featured: true
      },
      {
        name: 'AI Systems',
        slug: 'ai-systems',
        description: 'In-depth field analysis of frontier foundation models, high-throughput training topologies, distributed MLOps orchestration, and production inference architectures at enterprise scale.',
        icon: 'psychology',
        color: 'secondary',
        featured: true
      },
      {
        name: 'Cloud Arch',
        slug: 'cloud-arch',
        description: 'Scalable cloud infrastructure, distributed memory fabrics, multi-region failover, and hyperscale cloud cost engineering.',
        icon: 'cloud_sync',
        color: 'primary',
        featured: true
      },
      {
        name: 'Cybersecurity',
        slug: 'cybersecurity',
        description: 'Zero-trust architecture, post-quantum cryptographic primitives, eBPF telemetry security, and container supply chain defense.',
        icon: 'shield_lock',
        color: 'error',
        featured: true
      },
      {
        name: 'Engineering Ops',
        slug: 'engineering-ops',
        description: 'Autonomous CI/CD pipelines, continuous verification, self-healing deployments, and modern engineering leadership paradigms.',
        icon: 'terminal',
        color: 'tertiary',
        featured: true
      },
      {
        name: 'Enterprise SaaS',
        slug: 'enterprise-saas',
        description: 'Large-scale multi-tenant systems, database tenancy models, server-driven UI, and API gateways.',
        icon: 'corporate_fare',
        color: 'primary',
        featured: true
      },
      {
        name: 'Decentralized',
        slug: 'decentralized',
        description: 'Decentralized infrastructure, distributed consensus mechanisms, and zero-knowledge proof verification at line rate.',
        icon: 'hub',
        color: 'secondary',
        featured: true
      }
    ];

    const categoryMap = {};
    for (const c of categoriesData) {
      let cat = await Category.findOne({ slug: c.slug });
      if (!cat) {
        cat = await Category.create(c);
      }
      categoryMap[c.slug] = cat;
    }
    console.log(`[Seed] Seeded ${Object.keys(categoryMap).length} categories.`);

    // 3. Seed Authors
    const authorsData = [
      {
        name: 'Dr. Evelyn Vance',
        slug: 'dr-evelyn-vance',
        role: 'VP Platform Intelligence',
        company: 'Quantix Labs',
        bio: 'Evelyn specializes in distributed matrix decomposition, tensor parallelism scaling, and multi-tenant cognitive pipelines. Previously Principal Engineer at HyperCloud Infrastructure.',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCInkdeAwmPtyQdFFTdQfro3uB_tPYOuRGZ7n7u9eYMsFRD9PYeQzTSxjggZ-SqswYmIFJnUQrfcTXE5jjVKZ94pyJvTL8MeakSILxivK9HveDjryHLyvnbmpDpNRFGYFSt6QGCxscNUmt8xT2il0Txl147Nt5cxBbqBuRwsUmuRnRmtR9VnzDsn_m40ubkdQshpzotEVEOslwt15PtFDjIxtAyBQappH5xrcP1G7U',
        email: 'evance@quantix.internal',
        website: 'https://evelynvance.io',
        paperCount: 48
      },
      {
        name: 'Dr. Elena Vance',
        slug: 'dr-elena-vance',
        role: 'Chief Systems Architect',
        company: 'TechPulse Research',
        bio: 'Directs systems architecture research across autonomous agent clusters, distributed memory fabrics, and zero-trust protocol designs.',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYE6Coi2qHlGUCesLBQusm7rs1N11EJjatNPgsIq-X8OQ7P_H2mdSbLixVzWnPdt2125qFBBnJlY3LsQ2GKFJ7PjGRk_NO_KymcBRTx-Mj_ZSdk8x_drU7ImWSbCmcrFErjlXgYivPbUIYyK7xJKdQzS-n8euVZOXpkNt6UicBe-xBbtyRzXYMvUf4CL7x-DEZ2AVsbrBWXxC1kZBLpi43fhEgLHIKRgIAwODNNys',
        email: 'elena.vance@techpulse.io',
        paperCount: 36
      },
      {
        name: 'Dr. Sarah Chen',
        slug: 'dr-sarah-chen',
        role: 'Staff Infrastructure Fellow',
        company: 'TechPulse Research',
        bio: 'Specialist in Linux eBPF telemetry, kernel ring buffers, and zero-copy memory pipelines handling ultra-high transaction frequencies.',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvTMYxIXXr4RSXjwj7VaCAVG0SiaV-MfXnDF55p2_R9mWhJVeR5wbghFd1XtV4qvc2-sK5DFxNMCeGKKSWdHJhcNXOkgxmViZg_uuR9wrrhs-vhLM20zxkVJUr7KKOBqEiHFU2qMywjpqb3e15f_-AE-KOX46MoU8tk3AAKUB9bMkhrjXf2s0__K9PfxteIlPd4b1qz-BPVsc3hznQQR8owwL_poQ_fgVev9ADrNo',
        paperCount: 29
      },
      {
        name: 'Mei-Ling Zhou',
        slug: 'mei-ling-zhou',
        role: 'Principal Cloud Systems Engineer',
        company: 'Aether Cloud Group',
        bio: 'Architecting distributed memory fabrics to eliminate repetitive serialization costs in high-volume microservices pipelines.',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBsHrYmhVVEd4nS4yGpD_02_G3H-1_Tcxtb0ywCZNSv7yzcMnVAHvel-cxgtBWwmHXk3C1HjHcd08d4aLTZA5QPvaHxAUcExXo3F-QXuAGa38M4P0EjGWYEY_I43SPARDZCyz7m7XRJr2lakFYjXcY413na0mNAQtv3hFW0_EOzymEqCxaqLXpGoUi2BLCaJjA67y0Ane7_xOrvC06oFyOrAhZh-26yFzwJX-jTjYQ',
        paperCount: 19
      },
      {
        name: 'Marcus Reed',
        slug: 'marcus-reed',
        role: 'Principal Security Researcher',
        company: 'Vanguard Cyber Systems',
        bio: 'Researches lattice-based key exchange and zero-trust service mesh policies for critical enterprise infrastructure.',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBgzMXchVkXLi1FQTCKXdvIXfFS7Oo13iW6Nmuvq_LXZV1Iyi898XqbUn1hnaXlMy7TKQrWkVSkR078FQoYPFzBqE8SC9POL_RHoXoyEse2eXOuoKa_tkIlgdfNq4jScCsOyLBDl-JIUsRdFfktfeUSjk7OQaTFSLrTdfGESkskBEv7dVwB7l8W6vRfJcU6FCTbrUYDxpNDW-YMAbIsCC1FCAxM6r_Kkjh008tgwtc',
        paperCount: 22
      },
      {
        name: 'Kavita Rao',
        slug: 'kavita-rao',
        role: 'VP Engineering Operations',
        company: 'FlowOps Systems',
        bio: 'Pioneer in continuous verification, pipeline synthesis, and self-healing CI/CD architectures for mission-critical codebases.',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLernfgd51e5uECtTllInP62mF3H-hc1ndVD9ka0axIWwxp-tb_v8raiXLUOReTM_J18J1-C7DDWsWbMkHbCvZY6JlrnBfTsNY7deezAVqRMMjxuYck8gX1fyeFh1oo4gwUJhGrQhpcGYewH9bV9ZeyPsoqMBI6BdTE0R744v3KynXB0k3YvywJLxBH7TZ69EY5-dU_2ZX74EJ31rsUquCG9OAf58EZgfiMBe-iMg',
        paperCount: 15
      }
    ];

    const authorMap = {};
    for (const a of authorsData) {
      let author = await Author.findOne({ slug: a.slug });
      if (!author) {
        author = await Author.create(a);
      }
      authorMap[a.slug] = author;
    }
    console.log(`[Seed] Seeded ${Object.keys(authorMap).length} authors.`);

    // 4. Seed Tags
    const tagsData = [
      'Agentic AI', 'Autonomous Agents', 'Multi-Agent Systems',
      'Workflow Orchestration', 'AI Governance', 'Enterprise Operations',
      'Enterprise AI', 'Cloud Architecture', 'Distributed Computing',
      'GPU Infrastructure', 'vLLM', 'Zero Trust', 'DevOps', 'eBPF',
      'High Throughput', 'Microservices', 'Post-Quantum', 'CI/CD'
    ];
    const tagMap = {};
    for (const t of tagsData) {
      const slug = t.toLowerCase().replace(/[\s\W-]+/g, '-');
      let tag = await Tag.findOne({ slug });
      if (!tag) {
        tag = await Tag.create({ name: t, slug });
      }
      tagMap[slug] = tag;
    }

    // 5. Seed Articles matching Stitch Designs
    const postsData = [
      // Primary Featured Homepage Article (2026)
      {
        title: 'Beyond Chatbots: How Agentic AI Is Transforming Enterprise Operations in 2026',
        slug: 'beyond-chatbots-how-agentic-ai-is-transforming-enterprise-operations-in-2026',
        excerpt: 'How autonomous, goal-directed AI agents move beyond reactive chat interfaces to plan, invoke enterprise tools, orchestrate multi-step workflows, and enforce governance across engineering, support, finance, and analytics.',
        featuredImage: '/images/agentic-ai-enterprise-2026.jpg',
        featuredImageCaption: 'Autonomous agent orchestration topology combining planning, tool execution, and zero-trust enterprise governance.',
        author: authorMap['dr-elena-vance']._id,
        category: categoryMap['artificial-intelligence']._id,
        tags: [
          tagMap['agentic-ai']._id,
          tagMap['autonomous-agents']._id,
          tagMap['multi-agent-systems']._id,
          tagMap['workflow-orchestration']._id,
          tagMap['ai-governance']._id,
          tagMap['enterprise-operations']._id
        ],
        status: 'published',
        publishedAt: new Date(),
        readingTime: '7 min read',
        isFeatured: true,
        isTrending: true,
        isEditorsPick: true,
        rankOrder: 1,
        views: 18450,
        likes: 642,
        benchmarks: {
          reportName: 'Editorial Feature',
          version: '2026 Edition',
          headline: 'Goal-directed reasoning & bounded tool execution',
          efficiency: 'Policy-Enforced Autonomy'
        },
        seoTitle: 'Beyond Chatbots: How Agentic AI Is Transforming Enterprise Operations in 2026',
        seoDescription: 'Explore how autonomous Agentic AI systems move beyond reactive chatbots to orchestrate multi-step enterprise workflows across software engineering, support, finance, and analytics.',
        content: AGENTIC_ARTICLE_CONTENT
      },

      // Supporting Trending Article
      {
        title: 'The Next Horizon: Enterprise Multi-Agent Systems in Production',
        slug: 'the-next-horizon-enterprise-multi-agent-systems-in-production',
        excerpt: 'Why frontier tech teams are dismantling monolithic LLM orchestrators in favor of distributed, role-specialized agent clusters with zero-trust IPC protocols.',
        featuredImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcvnvAQD2jhNA9N7aJqaafuQ2DY-hXiulUpnvCUzd-8TR5tAgQIdE6OYnwl4xgGTtiAALSWM_Z0EZpJbR0RGjnTqlGubWt7o3_6l_bcTvt7KUKIgbFHUQ16luOjJEf6Khh8cXWvQiJDydnnziltOjDl5DN6Zq9hs1q5Hrqr8J-Sfush15HkiFZc6tOO4289bciELbklcGfU7BCEVMhey_eExukSkenwVKJ_xeFV80',
        author: authorMap['dr-elena-vance']._id,
        category: categoryMap['ai-systems']._id,
        tags: [tagMap['enterprise-ai']._id, tagMap['distributed-computing']._id],
        status: 'published',
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
        readingTime: '6 min read',
        isFeatured: false,
        isTrending: true,
        views: 34820,
        likes: 1240,
        benchmarks: {
          reportName: 'Benchmark Report',
          version: 'v4.8-GA',
          headline: '410% throughput bump across 12-node clusters',
          efficiency: '88.4% Efficiency'
        },
        content: `
<section id="introduction">
  <p class="font-body-editorial-lead text-body-editorial-lead text-on-surface-variant leading-relaxed mb-6">
    Why frontier tech teams are dismantling monolithic LLM orchestrators in favor of distributed, role-specialized agent clusters with zero-trust IPC protocols.
  </p>
  <p class="font-body-editorial text-body-editorial text-on-surface leading-loose mb-6">
    As foundational models proliferate across large engineering organizations, monolithic orchestration frameworks have proven fragile under enterprise latency constraints. Single mega-prompts attempting to handle retrieval, code synthesis, schema validation, and tool execution introduce compounding stochastic failure modes.
  </p>
</section>

<div class="relative p-8 my-8 rounded-xl bg-surface-container-low border-l-4 border-primary shadow-sm">
  <p class="font-headline-lg text-headline-lg text-editorial-navy italic leading-snug mb-3">
    "Decoupling reasoning from execution via strongly typed inter-process protocols is the only verified path toward deterministic enterprise autonomy."
  </p>
  <span class="font-label-md text-label-md text-on-surface font-body-ui-medium uppercase tracking-wider">— TechPulse Systems Architecture Council</span>
</div>

<section id="cluster-topology">
  <h2 class="font-headline-md text-headline-md text-editorial-navy mt-8 mb-4">Cluster Topology & Typed IPC</h2>
  <p class="font-body-editorial text-body-editorial text-on-surface leading-loose mb-4">
    Production deployments break monolithic chains into discrete micro-agents communicating over gRPC message buses. Each specialized worker operates with strictly bounded memory spaces, deterministic state machines, and fine-grained cryptographic credentials.
  </p>
</section>
        `
      },

      // Deep Dive Reading Article
      {
        title: 'Architecting Enterprise LLMs: High-Throughput Inference & Resilient Fallbacks at Scale',
        slug: 'architecting-enterprise-llms-high-throughput-inference-resilient-fallbacks-at-scale',
        excerpt: 'A pragmatic field manual on handling concurrency spikes, stateful memory orchestration, context caching, and zero-downtime model swap routines across heterogeneous multi-cloud clusters.',
        featuredImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADZ46iCjCzDAqup--O0VdYCf6MCg4kjfTQInw3vMWlUtq1AVsveNzIRm9zyHPCmAAW7pXkQOssiwtLNgUlpkvCA0RCHK2_bhH0OqY28h590WpeYNKta3QD4frrjkaYVjrOpsDDd1wfoRVgb66bCMDVQjEpaoU2mrV5EdZx01izXVIegWDQ34wgOAocIbmLMLW7AV3xco361gXrwzHRLW2QtN985XiWdWIJq6jmxLQ',
        featuredImageCaption: 'High-concurrency model gateway with preemptive KV-cache replication and hardware accelerator autoscaling.',
        author: authorMap['dr-evelyn-vance']._id,
        category: categoryMap['ai-systems']._id,
        tags: [tagMap['enterprise-ai']._id, tagMap['gpu-infrastructure']._id, tagMap['vllm']._id],
        status: 'published',
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4), // 4 days ago
        readingTime: '8 min read',
        isFeatured: false,
        isTrending: true,
        isEditorsPick: true,
        rankOrder: 1,
        views: 42190,
        likes: 1890,
        content: `
<section class="space-y-6" id="introduction">
  <p class="font-body-editorial text-body-editorial text-on-surface leading-loose first-letter:float-left first-letter:font-headline-lg first-letter:text-[64px] first-letter:leading-none first-letter:mr-3 first-letter:pr-1 first-letter:text-primary first-letter:font-bold">
    Deploying foundational language models across strict-governance corporate environments exposes architectural friction points unseen in standard web microservices. Where traditional CRUD applications scale horizontally on stateless compute tiers, generative inferencing introduces massive tensor memory bounds, unpredictable token-generation latency, and exponential cost curves.
  </p>
  <p class="font-body-editorial text-body-editorial text-on-surface leading-loose">
    Organizations moving past pilot playgrounds to enterprise-grade workloads must address three immutable physical constraints: memory bandwidth limits on tensor-parallel GPUs, latency degradation under dynamic context lengths, and predictable SLA enforcement during downstream provider disruptions.
  </p>
</section>

<div class="relative p-8 my-8 rounded-xl bg-surface-container-low border-l-4 border-primary shadow-sm">
  <p class="font-headline-lg text-headline-lg text-editorial-navy italic leading-snug mb-4">
    “In high-throughput LLM architectures, context eviction is not a caching detail; it is the fundamental mathematical boundary of your cloud margin.”
  </p>
  <div class="flex items-center gap-3">
    <span class="w-8 h-px bg-primary"></span>
    <span class="font-label-md text-label-md text-on-surface font-body-ui-medium uppercase tracking-wider">Quantix Systems Benchmark Group</span>
  </div>
</div>

<section class="space-y-6 pt-4" id="kv-cache-optimization">
  <div class="flex items-center gap-3">
    <span class="font-code-inline text-code-inline px-2 py-0.5 rounded bg-surface-container text-primary font-bold">01</span>
    <h2 class="font-headline-md text-headline-md text-editorial-navy">KV Cache Optimizations & PagedAttention</h2>
  </div>
  <p class="font-body-editorial text-body-editorial text-on-surface leading-loose">
    The Key-Value (KV) cache grows linearly with sequence length and batch size. In a default PyTorch implementation, contiguous memory allocations force up to 60-80% memory fragmentation. By introducing paging mechanisms similar to virtual memory operating systems, platforms can allocate dynamic non-contiguous physical blocks without allocating speculative headroom upfront.
  </p>
</section>

<section class="space-y-6 pt-4" id="latency-benchmarks">
  <div class="flex items-center gap-3">
    <span class="font-code-inline text-code-inline px-2 py-0.5 rounded bg-surface-container text-primary font-bold">02</span>
    <h2 class="font-headline-md text-headline-md text-editorial-navy">Empirical Serving Paradigms</h2>
  </div>
  <p class="font-body-editorial text-body-editorial text-on-surface leading-loose">
    To determine optimal serving software stacks for a 70B parameter model, our engineering teams evaluated latency, concurrent request scalability, and resource saturation under synthetic enterprise workloads (6K token context, 500 token generation).
  </p>
</section>

<section class="space-y-6 pt-4" id="resilience-fallbacks">
  <div class="flex items-center gap-3">
    <span class="font-code-inline text-code-inline px-2 py-0.5 rounded bg-surface-container text-primary font-bold">03</span>
    <h2 class="font-headline-md text-headline-md text-editorial-navy">Production Fallback Checklist</h2>
  </div>
  <p class="font-body-editorial text-body-editorial text-on-surface leading-loose">
    High availability in generative AI infrastructure requires graceful degradation rather than binary pass/fail states. The following tactical checklist must be enforced across regional gate clusters:
  </p>
  <ul class="space-y-3 font-body-editorial text-body-editorial text-on-surface">
    <li class="flex items-start gap-3 p-3.5 rounded-lg bg-surface-container-lowest shadow-sm border border-crisp/60">
      <strong class="font-headline-sm text-headline-sm text-editorial-navy block mb-0.5">Tiered Quantization Hot-Swapping:</strong>
      Deploy smaller FP8/AWQ fallback checkpoints to take secondary queue traffic whenever GPU high-watermark memory exceeds 92%.
    </li>
    <li class="flex items-start gap-3 p-3.5 rounded-lg bg-surface-container-lowest shadow-sm border border-crisp/60">
      <strong class="font-headline-sm text-headline-sm text-editorial-navy block mb-0.5">Stateless Streaming Session Re-routing:</strong>
      Implement distributed Redis token counters ensuring that interrupted SSE reconnect seamlessly with zero prompt token re-computation.
    </li>
  </ul>
</section>
        `
      },

      // Archive Lead Highlight Story
      {
        title: 'Deconstructing Zero-Copy IO Architecture in High-Throughput Stream Processing',
        slug: 'deconstructing-zero-copy-io-architecture-in-high-throughput-stream-processing',
        excerpt: 'An architectural breakdown of Linux eBPF telemetry, kernel ring buffers, and zero-copy memory pipelines handling 2.4 million transactions per second without cache invalidation penalties.',
        featuredImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDPZYWBvgfiuHq_uKdzgfvgTxYvnso_iJfPt5mjiMgTojFdCUoKpt_m1Q6_cgHyrok1B6zlMO6nlqd4LeXUpQrowWIOi45i5TRbO4FhK190LeYOuFSW6zg5kY9zyphL5dpeyBfugDoRMNHuXnspgy6V2UUJCjM8onghRs29u4DeetsXAJcA52t4Ggl0cIQYKGWRBR0Wy3mqOLpR2NXPMvgbhH5BAdHvt54mkC6Wvv0',
        author: authorMap['dr-sarah-chen']._id,
        category: categoryMap['cloud-arch']._id,
        tags: [tagMap['ebpf']._id, tagMap['high-throughput']._id, tagMap['distributed-computing']._id],
        status: 'published',
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
        readingTime: '14 min read',
        isFeatured: false,
        isTrending: true,
        views: 28400,
        likes: 950,
        content: `
<section id="zero-copy-fundamentals">
  <p class="font-body-editorial-lead text-body-editorial-lead text-on-surface-variant leading-relaxed mb-6">
    Traditional POSIX socket I/O introduces redundant memory copies between kernel space, user space buffers, and network interfaces.
  </p>
  <p class="font-body-editorial text-body-editorial text-on-surface leading-loose mb-6">
    By mapping shared circular ring buffers directly between eBPF program hooks and user-space consumer processes, modern data pipelines bypass context switching penalties entirely. This essay provides benchmarking metrics and production deployment guidance for Linux 6.x kernels.
  </p>
</section>
        `
      },

      // Card 1 from Homepage & Archive
      {
        title: 'Memory-Centric Computing: Moving State Out of Ephemeral Microservices',
        slug: 'memory-centric-computing-moving-state-out-of-ephemeral-microservices',
        excerpt: 'Exploring high-concurrency distributed memory fabrics to eliminate repetitive serialization costs in high-volume microservices pipelines.',
        featuredImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC11SmsyU-ghMdCt1UiKnkiQDiBpkKcqig5IZJYvqD_i2TTRTc5ksuMAHSsIbgiSIYSnHeVGruQQoWJQA6Bj7Yxq-caK49DosETFARYgNdNvjuOzzdFdRzwvz584zjFfmwtQFqpyJZm_LBPKwshkQYh32YlRHui8Q1enYGUpBQf2PIzQqAAbO8jUc76pnGc1hyk-0fl4U9ehxQ2-k3_lpIsE_bK2rwPhYW9v9x17Ho',
        author: authorMap['mei-ling-zhou']._id,
        category: categoryMap['cloud-arch']._id,
        tags: [tagMap['cloud-architecture']._id, tagMap['microservices']._id],
        status: 'published',
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 6),
        readingTime: '4 min read',
        isTrending: true,
        views: 18200,
        likes: 670,
        content: `
<section>
  <p class="font-body-editorial text-body-editorial text-on-surface leading-loose">
    As microservices scale horizontally across Kubernetes pods, JSON/Protobuf serialization consumes up to 35% of total CPU cycles. Distributed shared memory fabrics allow multiple application workers to read read-only state directly from RDMA-enabled RAM banks with sub-microsecond latency.
  </p>
</section>
        `
      },

      // Card 2: Cybersecurity
      {
        title: 'Zero-Trust at Layer 7: Post-Quantum Cryptography in Service Meshes',
        slug: 'zero-trust-at-layer-7-post-quantum-cryptography-in-service-meshes',
        excerpt: 'How forward-looking infrastructure architects are rolling out lattice-based key exchange across Kubernetes ingress points before NIST deadlines.',
        featuredImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCl7mq6lGjn9rQVfasa3sf2axliNFDSFd5IfgFhBu18KwSiefATBID3UKNgA9k2zRVBO412gpSrJXv_Da7ctSzUqfNoAoeUnjuQLXWkHv02z_e0i435Tttj8KCxu12IS1FDm0Q7_0NUSfkamlVn1J9Q1BI4kUpEvCoA7_V5l1P1_dzr5mjPANmCe4WZyj0ogPHJqco-MC8I4UTufjycfy50QAt85U2UB8ZrkYk9afM',
        author: authorMap['marcus-reed']._id,
        category: categoryMap['cybersecurity']._id,
        tags: [tagMap['zero-trust']._id, tagMap['post-quantum']._id],
        status: 'published',
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7),
        readingTime: '8 min read',
        isTrending: true,
        views: 22100,
        likes: 830,
        content: `
<section>
  <p class="font-body-editorial text-body-editorial text-on-surface leading-loose">
    With the finalization of NIST post-quantum standards (ML-KEM and ML-DSA), enterprise service meshes must prepare for increased TLS handshake packet sizes. We audit the practical impact on Envoy proxy CPU overhead and inter-cluster latency.
  </p>
</section>
        `
      },

      // Card 3: Engineering Ops
      {
        title: 'Continuous Verification: Moving Past Observability into Self-Healing CI/CD',
        slug: 'continuous-verification-moving-past-observability-into-self-healing-cicd',
        excerpt: 'Analyzing autonomous pipeline telemetry that quarantines regressive builds, synthesizes unit patches, and runs regression suites in sandbox stages.',
        featuredImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_QyKUgqLUeZXwYQTCl4OiDn6sssuiFYJMo6TrgIsUS1VHl3uyhPNvsb1biokRA6hozN6XVmyLi8Tfq3-mRchsdbFggqlAb4lhthWjfwxgoxRtt2hK6XvJma20xdvdaQyNavcuMi2mdKHdN_7cKTlhg028sOLhwBWbX_eBQQSO_a8wE8bXkwHnolQj6Gpde7KF-OG9V1hnO1_9XrrtH2w5_PuWmvaBOqvsen7gtXE',
        author: authorMap['kavita-rao']._id,
        category: categoryMap['engineering-ops']._id,
        tags: [tagMap['ci-cd']._id, tagMap['devops']._id],
        status: 'published',
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 8),
        readingTime: '5 min read',
        views: 19500,
        likes: 710,
        content: `
<section>
  <p class="font-body-editorial text-body-editorial text-on-surface leading-loose">
    Static linting and pre-merge unit tests are insufficient for complex distributed services. Continuous verification deploys canary workers into live shadow traffic, analyzing statistical divergence in p99 latency before automated promotion.
  </p>
</section>
        `
      },

      // Card 4: Hardware Director
      {
        title: 'Silicon Interconnect Bottlenecks in 100k GPU Clusters',
        slug: 'silicon-interconnect-bottlenecks-in-100k-gpu-clusters',
        excerpt: 'Optical transceivers, co-packaged optics, and PCIe Gen 6 switches: a technical audit of what physically slows down distributed transformer backpropagation at hyperscale.',
        featuredImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEo7aqfu3oLTun435Hitg6IB8EV4IG6YpXl7LRiph40CZDC7g5-uJiL1SUIkh8mw3__w6bz6eQYY2-A_rKbSpvbZaUFeKjDiPEWA-1AN5Pui7W7YRtu1e3M_qHeXubPLI5rV552Ol70g8PiM8BEeX9bHjHnvKqUs1_-8FTok3wN3EDgR09-mrpej2MqgK5odJO7krpU6sbI9se1Eqp7ME2I4Tu81fYGmj5emh0oio',
        author: authorMap['dr-elena-vance']._id,
        category: categoryMap['ai-systems']._id,
        tags: [tagMap['gpu-infrastructure']._id, tagMap['enterprise-ai']._id],
        status: 'published',
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 9),
        readingTime: '7 min read',
        views: 31200,
        likes: 1120,
        content: `
<section>
  <p class="font-body-editorial text-body-editorial text-on-surface leading-loose">
    As cluster scale grows from 16,000 to 100,000 accelerators, network hop latency and all-reduce synchronization barriers dominate the compute equation. This teardown examines co-packaged optics and photonic interconnects designed to break copper transmission barriers.
  </p>
</section>
        `
      },

      // Card 5: Leadership
      {
        title: 'The Death of Agile Ceremony: Why Leading Engineering Orgs Switched to RFC-First Async Flow',
        slug: 'the-death-of-agile-ceremony-why-leading-engineering-orgs-switched-to-rfc-first-async-flow',
        excerpt: 'How Stripe, Shopify, and Figma stripped recurring synchronization standups to favor structured, written Request For Comments documents.',
        featuredImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZQtF0Nm3C7wABE4JVEDqGz_cgcigcmbM0yYR6g578hTP-V2DxqC-JrWjC5D8jbqVaNCSzCRf0sEx3vzH1m72f2wmyWEENQCS51EKI1Yw8cWfdO-rhBDiEfNGTF2Lzz_uaSx7qpi-svla41pGuG8YTsM84Tl6FWLHw0w6VucZH_8Fm_NvWweqMf_CfP6HN7dldALFS5uyo8ry7pa0Hbf45LAn0Y_BYv83UVtZvquQ',
        author: authorMap['kavita-rao']._id,
        category: categoryMap['engineering-ops']._id,
        tags: [tagMap['devops']._id],
        status: 'published',
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10),
        readingTime: '10 min read',
        views: 26400,
        likes: 1450,
        content: `
<section>
  <p class="font-body-editorial text-body-editorial text-on-surface leading-loose">
    Engineering velocity is fundamentally capped by cognitive fragmentation. Replacing synchronous daily standups and sprint poker sessions with rigorous written architectural RFCs increases high-leverage focus time by over 40% across engineering cohorts.
  </p>
</section>
        `
      },

      // Scheduled Article (Demonstrating Scheduled Publishing Workflow)
      {
        title: 'Liquid Immersion Cooling in Hyperscale AI Clusters: The 2026 Operational Audit',
        slug: 'liquid-immersion-cooling-in-hyperscale-ai-clusters-the-2026-operational-audit',
        excerpt: 'Evaluating PUE reductions, dielectric fluid maintenance schedules, and thermal dissipation metrics across 50,000 GPU installations in high-density facilities.',
        featuredImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAoTc7-OkFMT_iG70rkGgTVUzLcwGm2ysOhZLjd-TKd5kTjUwNa_SAxnr2W9MKN_Pc7vuDjIZvYCUwqO0-AJEeikG81L6IKm9KqMYx0Rvp7vPJ_KfZ6C1nYxYLzotouSyKwzyhhOAVUdZCRXUfMzfaCq_d3O4WcYnC2GF-J_Rt4HLhHUIY7qlY_VjJMhrb9Z9bdzChuERz3-pN4e-Di5WZ1NKWMFJFemaXM9CBx25A',
        author: authorMap['dr-sarah-chen']._id,
        category: categoryMap['cloud-arch']._id,
        tags: [tagMap['gpu-infrastructure']._id, tagMap['cloud-architecture']._id],
        status: 'scheduled',
        scheduledAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3), // Scheduled 3 days from now
        readingTime: '9 min read',
        views: 0,
        likes: 0,
        content: `
<section>
  <p class="font-body-editorial text-body-editorial text-on-surface leading-loose">
    Traditional forced-air cooling reaches thermal density thresholds at 35 kW per rack. Modern 72-GPU Blackwell racks draw over 120 kW, making direct-to-chip liquid cooling and two-phase immersion systems mandatory infrastructure upgrades.
  </p>
</section>
        `
      },

      // Draft Article (Demonstrating Draft Workflow)
      {
        title: 'Evaluating Speculative Decoding Pipelines in Enterprise LLM Serving',
        slug: 'evaluating-speculative-decoding-pipelines-in-enterprise-llm-serving',
        excerpt: 'Quantifying memory overhead, token acceptance probability, and end-to-end latency benchmarks across Llama-3 clusters.',
        featuredImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBndtFF-Mz4wssdOTPz2oetq6p8Clspe9mC9vzjb_e-bturYAwQ41BfIzE4BLtwiJp9LjiAcHScZdTG2xSt5tFQJZnfDVX9BgVuA15ptlCBG7JfrHfEt8gPQKMXIuyEmImkc7X2ecf3XtwU4YZHyUtsAcvL35NQ2cVovszpUxIRrfcHJUJLXvp2ZVhBbgc2D0h_nFLJwFLAKxSu4KoG8wvaTXHTiVhDk70yoVWXHlw',
        author: authorMap['dr-evelyn-vance']._id,
        category: categoryMap['ai-systems']._id,
        tags: [tagMap['enterprise-ai']._id, tagMap['vllm']._id],
        status: 'draft',
        readingTime: '9 min read',
        views: 0,
        likes: 0,
        content: `
<section>
  <p class="font-body-editorial text-body-editorial text-on-surface leading-loose">
    Draft in progress: Analyzing the draft-target model parameter ratios and target verification speeds across varied domain vocabularies.
  </p>
</section>
        `
      }
    ];

    for (const p of postsData) {
      let post = await Post.findOne({ slug: p.slug });
      if (!post) {
        await Post.create(p);
      }
    }
    console.log(`[Seed] Seeded ${postsData.length} articles.`);

    // 6. Seed External News Initial Pool
    const newsData = [
      {
        title: 'Google DeepMind Unveils AlphaQubit for Quantum Error Correction',
        url: 'https://news.google.com/tech/alphaqubit-quantum-error-correction-2026',
        source: 'Google News — Technology',
        category: 'Technology',
        description: 'DeepMind showcases novel neural architecture reducing surface code threshold errors by an order of magnitude on physical superconducting quantum chips.',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJY2yoOCjSe2SDDQyVaphe18FNK1OAMtdTB2PGOxIv-1aGQwbtp7fasnuNOE8VKomjOAT2NxMACzfiH1KzOz7BmbHYAsZLEVcUwPvUk_rD_SSDdRRaXLHXPqTc5KdukAuwHB7b92c28Q_XBxaP3hROtLhOdeCjhHXSkxrDIalc3nPb1bL0MSB8tB3SszgApKOMMDzlUT3hjJqGw1i1V1YR5Osb4BtMkMWVYpfP2Yc',
        status: 'inbox',
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 5)
      },
      {
        title: 'AWS Announces Graviton4 Instances with 30% Higher Compute Performance',
        url: 'https://aws.amazon.com/about-aws/whats-new/graviton4-ga-announcement',
        source: 'AWS Architecture & Updates',
        category: 'Cloud Computing',
        description: 'Graviton4 chips enter General Availability with 96 Neoverse V2 cores, 2MB of L2 cache per core, and hardware-accelerated memory encryption.',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcvnvAQD2jhNA9N7aJqaafuQ2DY-hXiulUpnvCUzd-8TR5tAgQIdE6OYnwl4xgGTtiAALSWM_Z0EZpJbR0RGjnTqlGubWt7o3_6l_bcTvt7KUKIgbFHUQ16luOjJEf6Khh8cXWvQiJDydnnziltOjDl5DN6Zq9hs1q5Hrqr8J-Sfush15HkiFZc6tOO4289bciELbklcGfU7BCEVMhey_eExukSkenwVKJ_xeFV80',
        status: 'saved',
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 12)
      },
      {
        title: 'GitHub Copilot Workspace: Agentic Development Environments in Code Spaces',
        url: 'https://github.blog/2026-copilot-workspace-agentic-environments',
        source: 'GitHub Engineering Blog',
        category: 'DevOps & Engineering',
        description: 'GitHub launches Copilot Workspace natively orchestrating repository-wide refactors and automated pull request generation directly within isolated microVMs.',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_QyKUgqLUeZXwYQTCl4OiDn6sssuiFYJMo6TrgIsUS1VHl3uyhPNvsb1biokRA6hozN6XVmyLi8Tfq3-mRchsdbFggqlAb4lhthWjfwxgoxRtt2hK6XvJma20xdvdaQyNavcuMi2mdKHdN_7cKTlhg028sOLhwBWbX_eBQQSO_a8wE8bXkwHnolQj6Gpde7KF-OG9V1hnO1_9XrrtH2w5_PuWmvaBOqvsen7gtXE',
        status: 'inbox',
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 18)
      }
    ];

    for (const n of newsData) {
      let news = await ExternalNews.findOne({ url: n.url });
      if (!news) {
        await ExternalNews.create(n);
      }
    }
    console.log(`[Seed] Seeded ${newsData.length} external news discovery items.`);

    // 7. Seed Initial Activity Logs
    await ActivityLog.create({
      action: 'POST_PUBLISHED',
      entityType: 'post',
      title: 'Initial publication suite established',
      details: 'TechPulse editorial system verified with 8 production peer-reviewed articles.'
    });

    console.log('[Seed] Database initialization and seed completed successfully!');
  } catch (error) {
    console.error('[Seed] Database seed error:', error);
  }
};

const autoSeedIfEmpty = async () => {
  const postCount = await Post.countDocuments();
  if (postCount === 0) {
    console.log('[Seed] Database empty. Triggering automated seed...');
    await seedDatabase();
  }
};

module.exports = { seedDatabase, autoSeedIfEmpty };
