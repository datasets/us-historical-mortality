US life expectancy rose from 47 years in 1900 to 79 in 2018, and the age-adjusted death rate fell by 71%, from 2,518 to 724 per 100,000; in the 1918 flu year life expectancy dropped from 51 to 39. Historical CDC/NCHS age-adjusted death rates and life expectancy from 1900 through 2018. It contains age-adjusted rates, not crude death rates or death counts, and does not extend past 2018.

## What stands out

Life expectancy at birth for all races, both sexes fell from about 51 years in 1917 to 39 in 1918, then recovered to about 55 in 1919.

The published all-races, both-sexes age-adjusted death rate fell about 71%, from roughly 2,500 deaths per 100,000 in 1900 to 720 in 2018. This is not a comparison of identical geographic populations: the early death rates cover a changing group of Death Registration States, with nationwide coverage beginning in 1933.

## Data and interpretation

The archive contains 1,071 year–race–sex observations and 595 observations for five selected causes of death.

- [Death rates and life expectancy CSV](https://datahub.io/core/us-historical-mortality/_r/-/data/death-rates-life-expectancy.csv): one row per year, source race category and sex. All three race labels and all three sex categories are preserved.
- [Selected major causes CSV](https://datahub.io/core/us-historical-mortality/_r/-/data/major-causes.csv): one row per year and cause—Accidents, Cancer, Heart Disease, Influenza and Pneumonia, or Stroke. These five categories are not an exhaustive accounting of deaths.

Rates are per 100,000 people, adjusted to the 2000 US standard population. CDC's historical tables recalculate the earlier rates on that standard. Age-adjusted rates are comparison indexes rather than observed crude rates. Source decimal precision is retained without rounding the CSV values; empty cells mean missing data. The six Black and White life-expectancy observations in 2018 are missing, while all-races life expectancy continues through that year.

**Race labels require particular care.** The downloaded API labels rows “Black” from 1900 onward, while CDC's documentation says Black data are unavailable before 1960 and inconsistent before 1968. We preserve those source-labelled rows rather than relabel or delete them. `race_comparability_note` flags the contradiction before 1960 and inconsistent categories in 1960–1967. Do not treat the early “Black” series as a consistently defined Black population trend. The remaining flag, `historical_race_definitions_apply`, does not guarantee comparability; race definitions and reporting change over time.

`geographic_coverage` records the death-rate coverage: changing Death Registration States through 1932, United States from 1933. Revisions to the International Classification of Diseases can break cause-specific trends. The data are preserved as published; we do not adjust for these changes. See the [CDC dashboard notes](https://www.cdc.gov/nchs/data-visualization/mortality-trends/) and [historical methodology](https://www.cdc.gov/nchs/nvss/mortality/hist293.htm).

## Source and licence

Sources: CDC/NCHS, National Vital Statistics System, [Death rates and life expectancy at birth](https://data.cdc.gov/NCHS/NCHS-Death-rates-and-life-expectancy-at-birth/w9j2-ggv5) and [Age-adjusted death rates for selected major causes](https://data.cdc.gov/NCHS/NCHS-Age-adjusted-Death-Rates-for-Selected-Major-Cause/6rkc-nb2q). Both official API metadata records identify the licence as **Public Domain U.S. Government**, `USGOV_WORKS`, with [government-works terms](https://www.usa.gov/government-works); this package records that status as `US-PD`.

Suggested attribution: Bastian B, Tejada Vera B, Arias E, et al. *Mortality trends in the United States, 1900–2018.* National Center for Health Statistics, Centers for Disease Control and Prevention, US Department of Health and Human Services, 2020. The source data are available free from CDC. DataHub reformatted the data and added comparability flags. This adaptation is not endorsed by CDC, ATSDR, HHS or the United States Government.

This is a **frozen snapshot** retrieved on December 10, 2026. Its latest observation is 2018; it is a historical archive, not a current mortality feed. Raw API responses, metadata, API count responses, checksums and provenance are retained in the [GitHub repository](https://github.com/datasets/us-historical-mortality).

## Reproduce

Use Node.js 22.18 or newer; no dependencies are required:

```sh
node build.ts
node scripts/validate-datapackage.mjs .
node scripts/dataset-check.mjs . --new
```

The offline build verifies the archived checksums and API counts, exact field shapes, complete category grids, unique keys, expected missing values and literal source anchors. It sorts rows deterministically and retains the original numeric strings. Each API download uses a 50,000-row limit, well above the independently archived counts of 1,071 and 595.

`node fetch.ts` reuses the archive. `node fetch.ts --refresh` explicitly downloads all six API responses and checks row counts before replacing the snapshot. A new snapshot requires review of source definitions, coverage, anchors, provenance and frozen metadata before publication.
