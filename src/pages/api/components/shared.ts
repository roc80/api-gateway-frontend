import type { Rule } from 'antd/es/form';

/** HTTP 请求方法对应的 Tag 颜色 */
export const HTTP_METHOD_COLORS: Record<string, string> = {
  GET: 'green',
  POST: 'blue',
  PUT: 'orange',
  DELETE: 'red',
  PATCH: 'purple',
};

/** 获取请求方法对应的 Tag 颜色，未知方法返回 default */
export const getMethodColor = (method?: string): string =>
  HTTP_METHOD_COLORS[method?.toUpperCase() ?? ''] ?? 'default';

/**
 * 从接口异常中提取用户可读的错误信息，优先取后端返回的 detail 字段
 */
export const getApiErrorMessage = (error: any, fallback: string): string =>
  error?.data?.detail ||
  error?.response?.data?.detail ||
  error?.detail ||
  error?.message ||
  fallback;

/** 表单 JSON 字段校验规则：非空时必须是合法 JSON */
export const jsonFieldRule: Rule = {
  validator: async (_, value?: string) => {
    if (!value) return;
    try {
      JSON.parse(value);
    } catch {
      throw new Error('请输入有效的 JSON');
    }
  },
};
