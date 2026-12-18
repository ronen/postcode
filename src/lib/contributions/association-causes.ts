import { canonical } from '../identity.js';
import { addressKey } from './model.js';
import type { ChangeAddress, CauseRoute } from './model.js';

export interface RoutedChange { readonly change: ChangeAddress; readonly routes: Map<string, CauseRoute> }
export interface CauseNode {
  /** Only immutable publication and entry boundaries can be reused across reads. */
  readonly key?: string;
  expand(edges: CauseEdges): void;
}
export interface CauseEdges {
  direct(change: ChangeAddress, route: CauseRoute): void;
  follow(source: CauseNode, route: CauseRoute, after: number, through?: number): void;
}
type Changes = Map<string, RoutedChange>;
interface Parent { destination: Changes; route: CauseRoute; after: number; through: number }

/** Least fixed point over publication inputs and current references at one ledger position. */
export class AssociationCauses {
  readonly #memo = new Map<string, Changes>();
  constructor(readonly position: number, private readonly positionOf: (change: ChangeAddress) => number) {}

  derive(root: CauseNode): Iterable<RoutedChange> {
    const cached = root.key && this.#memo.get(root.key);
    if (cached) return cached.values();
    const nodes: { node: CauseNode; destination: Changes }[] = [];
    // Keep cycles local to this traversal until expansion and propagation succeed.
    const expanding = new Map<string, Changes>();
    const parents = new Map<Changes, Parent[]>();
    const events: { source: Changes; change: ChangeAddress; position: number }[] = [];
    const visit = (node: CauseNode) => {
      const known = node.key && (this.#memo.get(node.key) ?? expanding.get(node.key));
      if (known) return known;
      const destination: Changes = new Map();
      if (node.key) expanding.set(node.key, destination);
      nodes.push({ node, destination });
      return destination;
    };
    const result = visit(root);
    const add = (source: Changes, change: ChangeAddress, route: CauseRoute, position: number) => {
      const key = addressKey(change);
      let cause = source.get(key);
      if (!cause) {
        cause = { change, routes: new Map() };
        source.set(key, cause);
        events.push({ source, change, position });
      }
      cause.routes.set(route.kind + ('effect' in route ? route.effect : '') + canonical(route), route);
    };
    // Expand the reachable graph without recursion. Completed subgraphs need
    // only forward their original events, never their full route histories.
    for (const { node, destination } of nodes) node.expand({
      direct: (change, route) => add(destination, change, route, this.positionOf(change)),
      follow: (node, route, after, through = Infinity) => {
        const source = visit(node);
        if (source === destination) return;
        let incoming = parents.get(source);
        if (!incoming) {
          parents.set(source, incoming = []);
          if (node.key && this.#memo.has(node.key)) for (const { change } of source.values()) events.push({ source, change, position: this.positionOf(change) });
        }
        incoming.push({ destination, route, after, through });
      },
    });
    // A cause crosses each edge at most once. Other paths preserve their
    // immediate routes without re-enqueuing the cause around a cycle.
    for (const { source, change, position } of events) {
      for (const edge of parents.get(source) ?? []) {
        if (position > edge.after && position <= edge.through) add(edge.destination, change, edge.route, position);
      }
    }
    for (const [key, changes] of expanding) this.#memo.set(key, changes);
    return result.values();
  }
}
