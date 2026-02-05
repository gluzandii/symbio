/**
 * Types for the Company Matching Algorithm
 */

export interface MatchResult {
	/** Unique identifier of the matched company */
	company_id: string;

	/** Signup email from auth.users for the matched company */
	company_email: string | null;

	/** Final composite score (0-1) */
	final_score: number;

	/** R1: Audience segment compatibility score (0-1) */
	r1_audience: number;

	/** R2: Competition/conflict gate (-1 to 1, must be > 0 to pass) */
	r2_competition: number;

	/** R3: Lifecycle stage direction score (-0.3 to 1) */
	r3_lifecycle: number;

	/** R4: Usage context alignment score (0-1) */
	r4_usage: number;

	/** Audience size overlap ratio (0-1) */
	overlap_ratio: number;

	/** The matched intent used for scoring */
	matched_intent: string;
}

export interface MatchParams {
	/** Intent to use for matching (defaults to company's cacIntent[1]) */
	intent?: string | null;

	/** Maximum number of matches to return (1-100) */
	limit?: number;

	/** Minimum audience overlap ratio to include (0-1) */
	min_overlap_ratio?: number;
}

export interface MatchApiResponse {
	/** Whether the request was successful */
	success: boolean;

	/** Array of matched companies */
	matches: MatchResult[];

	/** Total number of matches returned */
	count: number;

	/** Parameters used in the request (POST only) */
	parameters?: MatchParams & { intent: string };

	/** Error message if unsuccessful */
	error?: string;
}

export interface MatchStatistics {
	/** Total number of matches */
	total: number;

	/** Average match score */
	averageScore: number;

	/** Number of high-quality matches (score >= 0.6) */
	highQualityCount: number;

	/** Number of medium-quality matches (0.4 <= score < 0.6) */
	mediumQualityCount: number;

	/** Number of low-quality matches (score < 0.4) */
	lowQualityCount: number;
}

export interface CompanyProfile {
	/** Unique company identifier */
	id: string;

	/** Target audience segment (e.g., 'SMB', 'Enterprise') */
	audienceSegment: string;

	/** Minimum audience size (in number of people/accounts) */
	audienceSizeMin: number;

	/** Maximum audience size (in number of people/accounts) */
	audienceSizeMax: number;

	/** Product/service category */
	productCategory: string;

	/** How the product is used (e.g., 'B2B', 'B2C') */
	usageContext: string;

	/** Current business lifecycle stage */
	lifecycleStage: string;

	/** Primary customer acquisition intent(s) */
	cacIntent: string[];

	/** Product categories to avoid partnering with */
	exclusions?: string[];
}

export interface ScoringWeights {
	/** Weight for R1: Audience segment (default 0.40) */
	w1: number;

	/** Weight for R2: Competition gate (default 0.30) */
	w2: number;

	/** Weight for R3: Lifecycle direction (default 0.20) */
	w3: number;

	/** Weight for R4: Usage context (default 0.10) */
	w4: number;
}

export interface AudienceAdjacency {
	/** First audience segment */
	a: string;

	/** Second audience segment */
	b: string;

	/** Adjacency score (0-1), how compatible these segments are */
	score: number;
}

export interface UsageAdjacency {
	/** First usage context */
	a: string;

	/** Second usage context */
	b: string;

	/** Adjacency score (0-1), how compatible these contexts are */
	score: number;
}

export interface LifecycleStage {
	/** Name of the business lifecycle stage */
	stage: string;

	/** Index indicating progression (1 = earliest, increasing = later stages) */
	stage_index: number;
}

/**
 * Constants for the matching algorithm
 */
export const MATCHING_CONSTANTS = {
	/** Default minimum overlap ratio */
	DEFAULT_MIN_OVERLAP: 0.3,

	/** Default maximum matches to return */
	DEFAULT_LIMIT: 50,

	/** Maximum allowed matches in one request */
	MAX_LIMIT: 100,

	/** Default scoring weights */
	DEFAULT_WEIGHTS: {
		w1: 0.4, // Audience
		w2: 0.3, // Competition
		w3: 0.2, // Lifecycle
		w4: 0.1 // Usage
	},

	/** Hard gate thresholds */
	HARD_GATES: {
		/** R1 must be > 0 to pass */
		MIN_AUDIENCE: 0,

		/** R2 must be > 0 to pass */
		MIN_COMPETITION: 0
	},

	/** Score quality thresholds */
	SCORE_QUALITY: {
		/** Score >= this is high quality */
		HIGH: 0.6,

		/** Score >= this is medium quality */
		MEDIUM: 0.4

		/** Score < MEDIUM is low quality */
	}
};
