/* eslint-disable react/display-name */
import { useMemo } from 'react'
import dynamic from 'next/dynamic'
import { getMDXComponent } from 'mdx-bundler/client'
import Image from './Image'
import CustomLink from './Link'
import TOCInline from './TOCInline'
import Pre from './Pre'
import { CloudinaryCarousel } from './CloudinaryCarousel'

// Components posts use without importing them (TinaCMS can't edit posts that
// have import lines). Loaded on demand, so only the posts that use a chart
// download Chart.js. chart.js/auto registers the chart types and scales,
// which the old per-post bundles got for free from Chart.js's UMD build.
const chart = (load) => dynamic(() => import('chart.js/auto').then(load), { ssr: false })

const charts = {
  PomodoroChartApril: chart(() => import('./pomodoros/PomodoroChartApril')),
  PomodoroDonutApril: chart(() => import('./pomodoros/PomodoroDonutApril')),
  PomodoroChartMay: chart(() => import('./pomodoros/PomodoroChartMay')),
  PomodoroDonutMay: chart(() => import('./pomodoros/PomodoroDonutMay')),
  PomodoroChartJuly: chart(() => import('./pomodoros/PomodoroChartJuly')),
  PomodoroDonutJuly: chart(() => import('./pomodoros/PomodoroDonutJuly')),
  PomodoroChartAug: chart(() => import('./pomodoros/PomodoroChartAug')),
  PomodoroDonutAug: chart(() => import('./pomodoros/PomodoroDonutAug')),
  PomodoroChartSept: chart(() => import('./pomodoros/PomodoroChartSept')),
  PomodoroDonutSept: chart(() => import('./pomodoros/PomodoroDonutSept')),
  YearEndSummary2019: chart(() => import('./pomodoros/YearEndSummary2019')),
  MayYearSummary: chart(() => import('./pomodoros/MayYearSummary')),
  TenKSteps: dynamic(() => import('./TenKSteps')),
}

export const MDXComponents = {
  Image,
  TOCInline,
  CloudinaryCarousel,
  ...charts,
  a: CustomLink,
  pre: Pre,
  wrapper: ({ components, layout, ...rest }) => {
    const Layout = require(`../layouts/${layout}`).default
    return <Layout {...rest} />
  },
}

export const MDXLayoutRenderer = ({ layout, mdxSource, ...rest }) => {
  const MDXLayout = useMemo(() => getMDXComponent(mdxSource), [mdxSource])
  // <TOCInline /> without a toc prop gets this post's headings, so posts don't
  // need the {props.toc} expression TinaCMS can't parse.
  const components = useMemo(
    () => ({
      ...MDXComponents,
      TOCInline: (props) => <TOCInline toc={rest.toc} {...props} />,
    }),
    [rest.toc]
  )

  return <MDXLayout layout={layout} components={components} {...rest} />
}
