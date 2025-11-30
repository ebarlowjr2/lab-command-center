"use client";

import React from "react";

type ZoneStatus = {
  id: string;
  name: string;
  vlan: string;
  status: "healthy" | "warning" | "down";
  uptime: string;
  cpuUsage: number;
  memUsage: number;
  hostsUp: number;
  hostsTotal: number;
  alerts: number;
  avgLatencyMs: number;
  primaryRouter?: string;
  primaryNode?: string;
  hosts: {
    name: string;
    type: "proxmox-node" | "vm" | "router" | "vpn" | "service";
    ip: string;
    status: "up" | "down" | "degraded";
    cpuUsage: number;
    memUsage: number;
    uptime: string;
  }[];
};

const mockZones: ZoneStatus[] = [
  {
    id: "core",
    name: "Core Infra Zone",
    vlan: "Mgmt (VLAN 10)",
    status: "healthy",
    uptime: "27 days 4h",
    cpuUsage: 41,
    memUsage: 63,
    hostsUp: 3,
    hostsTotal: 3,
    alerts: 0,
    avgLatencyMs: 0.6,
    primaryNode: "pve2.tcecure.lab",
    hosts: [
      {
        name: "pve1",
        type: "proxmox-node",
        ip: "192.168.1.5",
        status: "up",
        cpuUsage: 35,
        memUsage: 58,
        uptime: "48 days",
      },
      {
        name: "pve2",
        type: "proxmox-node",
        ip: "192.168.1.9",
        status: "up",
        cpuUsage: 47,
        memUsage: 68,
        uptime: "27 days",
      },
      {
        name: "ceph-01",
        type: "vm",
        ip: "192.168.1.20",
        status: "up",
        cpuUsage: 18,
        memUsage: 52,
        uptime: "19 days",
      },
    ],
  },
  {
    id: "devlab",
    name: "DevLab Zone",
    vlan: "VLAN 20",
    status: "warning",
    uptime: "14 days 9h",
    cpuUsage: 57,
    memUsage: 71,
    hostsUp: 6,
    hostsTotal: 7,
    alerts: 2,
    avgLatencyMs: 1.8,
    primaryNode: "acs-dc-01.acs.local",
    hosts: [
      {
        name: "ACS-DC-01",
        type: "vm",
        ip: "192.168.3.10",
        status: "up",
        cpuUsage: 22,
        memUsage: 49,
        uptime: "14 days",
      },
      {
        name: "WIN11-TRAIN-01",
        type: "vm",
        ip: "192.168.3.193",
        status: "up",
        cpuUsage: 19,
        memUsage: 39,
        uptime: "3h",
      },
      {
        name: "KALI-01",
        type: "vm",
        ip: "192.168.3.50",
        status: "up",
        cpuUsage: 29,
        memUsage: 61,
        uptime: "11h",
      },
      {
        name: "BLUE-TEAM-SIEM",
        type: "vm",
        ip: "192.168.3.60",
        status: "degraded",
        cpuUsage: 81,
        memUsage: 89,
        uptime: "6 days",
      },
      {
        name: "STUDENT-POOL",
        type: "vm",
        ip: "192.168.3.200-220",
        status: "up",
        cpuUsage: 46,
        memUsage: 72,
        uptime: "rotating",
      },
      {
        name: "LAB-UTILS",
        type: "vm",
        ip: "192.168.3.30",
        status: "up",
        cpuUsage: 9,
        memUsage: 23,
        uptime: "21 days",
      },
      {
        name: "WIN10-LEGACY",
        type: "vm",
        ip: "192.168.3.55",
        status: "down",
        cpuUsage: 0,
        memUsage: 0,
        uptime: "offline",
      },
    ],
  },
  {
    id: "edge",
    name: "Edge & Access Zone",
    vlan: "DMZ / VPN",
    status: "healthy",
    uptime: "73 days 2h",
    cpuUsage: 33,
    memUsage: 44,
    hostsUp: 4,
    hostsTotal: 4,
    alerts: 1,
    avgLatencyMs: 4.2,
    primaryRouter: "TCECure DreamWall",
    hosts: [
      {
        name: "DreamWall",
        type: "router",
        ip: "192.168.1.1",
        status: "up",
        cpuUsage: 12,
        memUsage: 27,
        uptime: "73 days",
      },
      {
        name: "CRC-VPN-001",
        type: "vpn",
        ip: "192.168.1.100",
        status: "up",
        cpuUsage: 21,
        memUsage: 34,
        uptime: "7 days",
      },
      {
        name: "GUAC-GW-01",
        type: "service",
        ip: "192.168.1.80",
        status: "up",
        cpuUsage: 15,
        memUsage: 41,
        uptime: "12 days",
      },
      {
        name: "NETMAKER-HUB",
        type: "service",
        ip: "192.168.1.90",
        status: "up",
        cpuUsage: 19,
        memUsage: 37,
        uptime: "32 days",
      },
    ],
  },
];

const statusColors: Record<ZoneStatus["status"], string> = {
  healthy: "bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/40",
  warning: "bg-amber-500/10 text-amber-400 ring-1 ring-amber-500/40",
  down: "bg-rose-500/10 text-rose-400 ring-1 ring-rose-500/40",
};

const hostStatusDot: Record<
  "up" | "down" | "degraded",
  { bg: string; label: string }
> = {
  up: { bg: "bg-emerald-500", label: "Up" },
  down: { bg: "bg-rose-500", label: "Down" },
  degraded: { bg: "bg-amber-500", label: "Degraded" },
};

export const LabDashboard: React.FC = () => {
  const zones = mockZones;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">
            TCecure Cyber Lab Command Center
          </h1>
          <p className="text-xs text-slate-400">
            Real-time status for Proxmox cluster, DevLab zone, and DreamWall
            edge.
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="uppercase tracking-wide text-emerald-300">
              Live
            </span>
          </div>
          <div className="text-slate-400">
            Updated: <span className="font-mono">now()</span>
          </div>
        </div>
      </header>

      <main className="flex-1 px-6 py-6 grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-6">
        <section className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SummaryCard
              title="Nodes Online"
              value="3"
              sub="Proxmox cluster"
            />
            <SummaryCard
              title="Active VMs"
              value="17"
              sub="Across all zones"
            />
            <SummaryCard
              title="Current Sessions"
              value="5"
              sub="Guacamole / VPN"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {zones.map((zone) => (
              <ZoneCard key={zone.id} zone={zone} />
            ))}
          </div>
        </section>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur p-4">
            <h2 className="text-sm font-semibold mb-3 flex items-center justify-between">
              Activity Timeline
              <span className="text-[11px] text-slate-500 uppercase tracking-wide">
                Last 24 hours
              </span>
            </h2>
            <ul className="space-y-3 text-xs">
              <TimelineItem
                time="10:32"
                label="WIN11-TRAIN-01 joined domain acs.local"
                zone="DevLab"
              />
              <TimelineItem
                time="09:58"
                label="Guac session: student01 → WIN11-TRAIN-01"
                zone="Edge & Access"
              />
              <TimelineItem
                time="09:41"
                label="CPU spike detected on BLUE-TEAM-SIEM (81%)"
                zone="DevLab"
                severity="warning"
              />
              <TimelineItem
                time="08:15"
                label="CRC-VPN-001 new client: crc-student-23"
                zone="Edge & Access"
              />
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur p-4">
            <h2 className="text-sm font-semibold mb-3">Alerts</h2>
            <div className="space-y-2 text-xs">
              <AlertPill
                label="DevLab SIEM high utilization"
                severity="warning"
              />
              <AlertPill
                label="1 VM offline in DevLab (WIN10-LEGACY)"
                severity="info"
              />
              <AlertPill
                label="DreamWall WAN jitter slightly elevated"
                severity="info"
              />
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
};

const SummaryCard: React.FC<{ title: string; value: string; sub: string }> = ({
  title,
  value,
  sub,
}) => (
  <div className="rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur px-4 py-3 flex flex-col gap-1">
    <span className="text-[11px] uppercase tracking-wide text-slate-400">
      {title}
    </span>
    <span className="text-2xl font-semibold">{value}</span>
    <span className="text-[11px] text-slate-500">{sub}</span>
  </div>
);

const ZoneCard: React.FC<{ zone: ZoneStatus }> = ({ zone }) => {
  const healthClass = statusColors[zone.status];

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 backdrop-blur p-4 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold">{zone.name}</h2>
          <p className="text-[11px] text-slate-500">{zone.vlan}</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${healthClass}`}
          >
            {zone.status === "healthy"
              ? "Healthy"
              : zone.status === "warning"
              ? "Degraded"
              : "Down"}
          </span>
          <span className="text-[10px] text-slate-500">
            Uptime: {zone.uptime}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400">
        <Metric label="CPU" value={`${zone.cpuUsage}%`} />
        <Metric label="Memory" value={`${zone.memUsage}%`} />
        <Metric
          label="Hosts"
          value={`${zone.hostsUp}/${zone.hostsTotal} online`}
        />
        <Metric
          label="Latency"
          value={`${zone.avgLatencyMs.toFixed(1)} ms`}
        />
      </div>

      <div className="text-[11px] text-slate-500">
        {zone.primaryNode && (
          <div>
            Primary node:{" "}
            <span className="font-mono text-slate-300">{zone.primaryNode}</span>
          </div>
        )}
        {zone.primaryRouter && (
          <div>
            Edge:{" "}
            <span className="font-mono text-slate-300">
              {zone.primaryRouter}
            </span>
          </div>
        )}
      </div>

      <div className="mt-1 border-t border-slate-800 pt-2 flex-1 min-h-[120px] max-h-[150px] overflow-y-auto pr-1">
        <ul className="space-y-1.5 text-[11px]">
          {zone.hosts.map((h) => {
            const dot = hostStatusDot[h.status];
            return (
              <li
                key={h.name}
                className="flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${dot.bg}`}
                  ></span>
                  <div className="min-w-0">
                    <div className="truncate text-slate-100">{h.name}</div>
                    <div className="text-[10px] text-slate-500 truncate">
                      {h.ip} • {dot.label}
                    </div>
                  </div>
                </div>
                <div className="text-[10px] text-right text-slate-500 font-mono">
                  CPU {h.cpuUsage}% · RAM {h.memUsage}%
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

const Metric: React.FC<{ label: string; value: string }> = ({
  label,
  value,
}) => (
  <div className="rounded-xl bg-slate-950/40 border border-slate-800/60 px-2 py-1 flex items-center justify-between">
    <span className="text-[10px] uppercase tracking-wide">{label}</span>
    <span className="text-xs font-mono text-slate-100">{value}</span>
  </div>
);

const TimelineItem: React.FC<{
  time: string;
  label: string;
  zone: string;
  severity?: "info" | "warning" | "critical";
}> = ({ time, label, zone, severity = "info" }) => {
  const color =
    severity === "critical"
      ? "bg-rose-500"
      : severity === "warning"
      ? "bg-amber-500"
      : "bg-sky-500";

  return (
    <li className="flex gap-3">
      <div className="flex flex-col items-center">
        <span className="h-2 w-2 rounded-full bg-slate-600" />
        <span className="flex-1 w-px bg-slate-800" />
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between text-slate-300">
          <span className="font-mono text-[11px] text-slate-500">{time}</span>
          <span
            className={`ml-2 px-1.5 py-0.5 rounded-full text-[9px] uppercase tracking-wide text-slate-950 ${color}`}
          >
            {zone}
          </span>
        </div>
        <div className="mt-0.5 text-[11px] text-slate-200">{label}</div>
      </div>
    </li>
  );
};

const AlertPill: React.FC<{
  label: string;
  severity: "info" | "warning" | "critical";
}> = ({ label, severity }) => {
  const colors =
    severity === "critical"
      ? "bg-rose-500/10 text-rose-300 border-rose-500/40"
      : severity === "warning"
      ? "bg-amber-500/10 text-amber-300 border-amber-500/40"
      : "bg-sky-500/10 text-sky-300 border-sky-500/40";

  return (
    <div
      className={`border rounded-full px-3 py-1 text-[11px] flex items-center justify-between ${colors}`}
    >
      <span className="truncate">{label}</span>
      <span className="ml-2 text-[9px] uppercase tracking-wide">
        {severity}
      </span>
    </div>
  );
};

export default LabDashboard;
