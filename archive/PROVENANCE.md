# Source and terms

Retrieved 10 December 2026 from the CDC/NCHS public Socrata datasets, not from a restricted CDC WONDER query. `manifest.json` records raw-response URLs, sizes and SHA-256 hashes. The data are the historical release through 2018, not current mortality estimates.

- Death rates and life expectancy at birth: https://data.cdc.gov/d/w9j2-ggv5 ; raw endpoint https://data.cdc.gov/resource/w9j2-ggv5.json?$limit=50000 ; metadata https://data.cdc.gov/api/views/w9j2-ggv5.json
- Age-adjusted death rates for selected major causes: https://data.cdc.gov/d/6rkc-nb2q ; raw endpoint https://data.cdc.gov/resource/6rkc-nb2q.json?$limit=50000 ; metadata https://data.cdc.gov/api/views/6rkc-nb2q.json

Both archived metadata responses explicitly declare `licenseId: USGOV_WORKS`, license name “Public Domain U.S. Government”, terms https://www.usa.gov/government-works and attribution NCHS/DVS. Public Access Level and Restriction Status are public. Package identifier US-PD records that declaration; it does not invent a Creative Commons grant.

CDC reuse terms were checked at https://www.cdc.gov/other/agencymaterials.html on 10 December 2026. Attribution and a non-endorsement statement are required; the data are available free at CDC. This package preserves the source values, reshapes column names and adds explanatory coverage flags. DataHub's calculated summaries are distinct from source values. CDC, HHS and the United States Government do not endorse this package.

Method sources: https://www.cdc.gov/nchs/data-visualization/mortality-trends/ and https://www.cdc.gov/nchs/nvss/mortality/hist293.htm . The current dashboard description says 1900–2018, while some archived Socrata descriptive text still says 2017; actual rows extend to 2018. Before 1933 the death-rate series covers changing Death Registration States, not the complete United States. Historical rates were recalculated using the 2000 population standard. ICD revisions can break cause-of-death comparability.

Source ambiguity preserved: the API labels a Black series all the way back to 1900, but its own metadata warns that Black-specific data are unavailable before 1960 and inconsistent before 1968. These source-labelled observations are retained with an explicit comparability warning; do not treat them as one consistently defined racial group. No early racial comparison is promoted.

Decision: publish an age-adjusted mortality and life-expectancy historical package. The candidate's proposed crude-rate coverage is not supplied by these source tables and is not claimed. A frozen snapshot keeps the archive's 2018 endpoint explicit; no automatic refresh workflow is installed.
